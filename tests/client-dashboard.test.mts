import assert from "node:assert/strict";
import test from "node:test";
import { getInvitationUrl } from "../lib/invitation-url.ts";

import { exportEventRsvpWorkbook } from "../features/dashboard/application/export-event-rsvp-workbook.ts";
import {
  createDashboardGuest,
  GuestManagementError,
  deleteDashboardHousehold,
  updateDashboardGuest,
  updateDashboardHousehold,
} from "../features/dashboard/application/manage-dashboard-guests.ts";
import type {
  AssignedDashboardEvent,
  ClientEventWorkspace,
  CreateDashboardGuestCommand,
  DashboardEventRole,
  DashboardGuest,
  DashboardGuestQuery,
  UpdateDashboardGuestCommand,
  UpdateDashboardHouseholdCommand,
} from "../features/dashboard/domain/client-dashboard.ts";
import type { ClientDashboardRepository } from "../features/dashboard/domain/client-dashboard-repository.ts";
import type {
  RsvpWorkbook,
  RsvpWorkbookExporter,
} from "../features/dashboard/domain/rsvp-workbook-exporter.ts";

const assignedEvent: AssignedDashboardEvent = {
  id: 42,
  name: "Nylgen & Kersee",
  slug: "nylgen-and-kersee",
  rsvpDeadline: "2026-12-01",
  role: "owner",
};

test("View invitation uses the public domain for migrated invitations", () => {
  for (const [slug, url] of [
    ["bernie-and-glenna", "https://bernieandglennawedding.moderninvites.com/"],
    ["marian-and-deejay", "https://mariananddeejaywedding.moderninvites.com/"],
    ["jaydee-and-bea", "https://jaydeeandbeawedding.moderninvites.com/"],
    ["edcel-and-apreal", "https://edcelandaprealwedding.moderninvites.com/"],
    ["ryan-and-anne", "https://ryanandannewedding.moderninvites.com/"],
    ["mario-and-inah", "https://marioandinahwedding.moderninvites.com/"],
    ["anjo-and-jasmin", "https://anjoandjasminwedding.moderninvites.com/"],
    ["jasmin-and-anjo-wedding", "https://anjoandjasminwedding.moderninvites.com/"],
    ["leslie-and-serj", "https://leslieandserjwedding.moderninvites.com/"],
    ["aljay-and-erlyn", "https://aljayanderlynwedding.moderninvites.com/"],
  ]) {
    assert.equal(getInvitationUrl(slug), url);
  }
});

test("View invitation preserves routes for invitations without a custom domain", () => {
  assert.equal(getInvitationUrl(assignedEvent.slug), "/nylgen-and-kersee");
});

class FakeDashboardRepository implements ClientDashboardRepository {
  role: DashboardEventRole | null = "owner";
  events: AssignedDashboardEvent[] = [assignedEvent];
  createdGuests: CreateDashboardGuestCommand[] = [];
  updatedGuests: UpdateDashboardGuestCommand[] = [];
  updatedHouseholds: UpdateDashboardHouseholdCommand[] = [];
  deletedHouseholdIds: number[] = [];

  async listAssignedEvents() {
    return this.events;
  }

  async getEventRole() {
    return this.role;
  }

  async getEventWorkspace(
    _userId: string,
    _eventId: number,
    _query: DashboardGuestQuery,
  ): Promise<ClientEventWorkspace | null> {
    return null;
  }

  async listAllEventGuests(): Promise<DashboardGuest[]> {
    return [];
  }

  async createGuest(
    _userId: string,
    command: CreateDashboardGuestCommand,
  ) {
    this.createdGuests.push(command);
  }

  async updateGuest(
    _userId: string,
    command: UpdateDashboardGuestCommand,
  ) {
    this.updatedGuests.push(command);
  }

  async deleteGuest() {}

  async updateHousehold(_userId: string, command: UpdateDashboardHouseholdCommand) {
    this.updatedHouseholds.push(command);
  }

  async deleteHousehold(
    _userId: string,
    _eventId: number,
    householdId: number,
  ) {
    this.deletedHouseholdIds.push(householdId);
  }
}

class FakeWorkbookExporter implements RsvpWorkbookExporter {
  createCount = 0;

  async create(): Promise<RsvpWorkbook> {
    this.createCount += 1;
    return {
      data: new Uint8Array([80, 75]),
      filename: "rsvp.xlsx",
      contentType:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    };
  }
}

const createCommand: CreateDashboardGuestCommand = {
  eventId: assignedEvent.id,
  invitationId: null,
  householdName: "Santos Family",
  maximumGuests: 4,
  fullName: "Ana Santos",
  guestType: "adult",
  dietaryRestrictions: null,
};

test("viewer access cannot create dashboard guests", async () => {
  const repository = new FakeDashboardRepository();
  repository.role = "viewer";

  await assert.rejects(
    () =>
      createDashboardGuest(repository, "client-user-id", createCommand),
    (error: unknown) =>
      error instanceof GuestManagementError &&
      error.code === "forbidden",
  );
  assert.equal(repository.createdGuests.length, 0);
});

test("owner access can add a guest to an existing household", async () => {
  const repository = new FakeDashboardRepository();
  const command: CreateDashboardGuestCommand = {
    ...createCommand,
    invitationId: 9,
    householdName: null,
    maximumGuests: null,
    fullName: "Ruby Grace Liwanag",
  };

  await createDashboardGuest(repository, "client-user-id", command);

  assert.deepEqual(repository.createdGuests, [command]);
});

test("a new household preserves its selected maximum guest count", async () => {
  const repository = new FakeDashboardRepository();

  await createDashboardGuest(
    repository,
    "client-user-id",
    createCommand,
  );

  assert.equal(repository.createdGuests[0]?.maximumGuests, 4);
});

test("an owner can remove an assigned household", async () => {
  const repository = new FakeDashboardRepository();

  await deleteDashboardHousehold(
    repository,
    "client-user-id",
    assignedEvent.id,
    12,
  );

  assert.deepEqual(repository.deletedHouseholdIds, [12]);
});

test("a viewer cannot remove a household", async () => {
  const repository = new FakeDashboardRepository();
  repository.role = "viewer";

  await assert.rejects(
    () =>
      deleteDashboardHousehold(
        repository,
        "client-user-id",
        assignedEvent.id,
        12,
      ),
    (error: unknown) =>
      error instanceof GuestManagementError &&
      error.code === "forbidden",
  );

  assert.deepEqual(repository.deletedHouseholdIds, []);
});

test("editor access can update a dashboard guest", async () => {
  const repository = new FakeDashboardRepository();
  repository.role = "editor";
  const command: UpdateDashboardGuestCommand = {
    eventId: assignedEvent.id,
    guestId: 8,
    fullName: "Ana Santos",
    guestType: "adult",
    attendanceStatus: "attending",
    dietaryRestrictions: "Vegetarian",
  };

  await updateDashboardGuest(repository, "client-user-id", command);

  assert.deepEqual(repository.updatedGuests, [command]);
});

test("an unassigned event cannot be exported", async () => {
  const repository = new FakeDashboardRepository();
  repository.events = [];
  const exporter = new FakeWorkbookExporter();

  const workbook = await exportEventRsvpWorkbook(
    repository,
    exporter,
    "client-user-id",
    assignedEvent.id,
  );

  assert.equal(workbook, null);
  assert.equal(exporter.createCount, 0);
});

test("an assigned event can be exported", async () => {
  const repository = new FakeDashboardRepository();
  const exporter = new FakeWorkbookExporter();

  const workbook = await exportEventRsvpWorkbook(
    repository,
    exporter,
    "client-user-id",
    assignedEvent.id,
  );

  assert.equal(workbook?.filename, "rsvp.xlsx");
  assert.equal(exporter.createCount, 1);
});

test("owners and editors can edit household names and guest limits", async () => {
  for (const role of ["owner", "editor"] as const) {
    const repository = new FakeDashboardRepository();
    repository.role = role;
    const command = { eventId: 42, householdId: 12, householdName: "Reyes Family", maximumGuests: 6 };
    await updateDashboardHousehold(repository, "client-user-id", command);
    assert.deepEqual(repository.updatedHouseholds, [command]);
  }
});

test("viewers and unassigned clients cannot edit households", async () => {
  for (const role of ["viewer", null] as const) {
    const repository = new FakeDashboardRepository();
    repository.role = role;
    await assert.rejects(
      updateDashboardHousehold(repository, "client-user-id", {
        eventId: 42, householdId: 12, householdName: "Reyes Family", maximumGuests: 6,
      }),
      (error: unknown) => error instanceof GuestManagementError && error.code === "forbidden",
    );
    assert.deepEqual(repository.updatedHouseholds, []);
  }
});

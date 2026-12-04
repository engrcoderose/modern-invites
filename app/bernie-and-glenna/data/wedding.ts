export const wedding = {
  names: "Bernie & Glenna",
  groom: "Bernie Almedora Manatad",
  bride: "Glenna Denn Lopez Reas",
  date: "January 10, 2027",
  datetime: "2027-01-10T13:00:00+08:00",
  deadline: "December 30, 2026",
  deadlineDate: "2026-12-30",
  deadlineWeekday: "Wednesday",
  email: "glennadennlopezreas@gmail.com",
  hashtag: "BERNIEfoundhisExtraorGLENNArylove",
  rsvpUrl: "https://view.page/3y6NfU",
  music: {
    src: music,
    title: "I Wanna Grow Old with You",
    artist: "Westlife",
    url: "https://www.youtube.com/results?search_query=i+wanna+grow+old+with+you+westlife",
  },
  guestNote: "Our celebration is planned with an intimate guest list. We sincerely appreciate your understanding that invitations are extended exclusively to the named guests.",
  venues: [
    { title: "The ceremony", name: "St. Francis Xavier Parish Church", address: "Brgy. Buntay, Abuyog, Leyte", time: "1:00 PM", note: "Please arrive by 12:30 PM, at least 30 minutes before the ceremony.", query: "St. Francis Xavier Parish Church Buntay Abuyog Leyte" },
    { title: "The reception", name: "Judge Eliseo Nitafan Lopez Function Hall", address: "Abuyog Academy, Brgy. Bito, Abuyog, Leyte", time: "After the ceremony", note: "Kindly proceed to the reception venue after the ceremony.", query: "Judge Eliseo Nitafan Lopez Function Hall Abuyog Academy Bito Abuyog Leyte" },
  ],
} as const;
import music from "../assets/music/i-wanna-grow-old-with-you.mp3";

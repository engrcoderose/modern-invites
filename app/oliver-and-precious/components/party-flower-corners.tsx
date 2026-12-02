import Image from "next/image";
import flowers from "../assets/design/party-gumamela-corner.webp";

export function PartyFlowerCorners() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image src={flowers} alt="" sizes="(max-width: 882px) 34vw, 300px" className="op-party-flower absolute -bottom-3 -left-3" />
      <Image src={flowers} alt="" sizes="(max-width: 882px) 34vw, 300px" className="op-party-flower absolute -bottom-3 -right-3 -scale-x-100" />
      <Image src={flowers} alt="" sizes="(max-width: 882px) 34vw, 300px" className="op-party-flower absolute -left-3 -top-3 -scale-y-100" />
      <Image src={flowers} alt="" sizes="(max-width: 882px) 34vw, 300px" className="op-party-flower absolute -right-3 -top-3 rotate-180" />
    </div>
  );
}

import { usePortfolio } from "../context/PortfolioContext";

export default function Footer() {
  const { portfolio } = usePortfolio();
  const { footer } = portfolio;

  return (
    <div className="footer">
      <i className="ri-shining-fill sparkle footer-s1" data-speed="6" />
      <i className="ri-shining-fill sparkle footer-s2" data-speed="4" />
      <i className="ri-shining-fill sparkle footer-s3" data-speed="8" />
      <i className="ri-shining-fill sparkle footer-s4" data-speed="5" />
      <div className="last-upper-txt">
        <h1>{footer.upperText || "Thank"}</h1>
      </div>
      <div className="last-lower-txt">
        <h1>{footer.lowerText || "You"}</h1>
      </div>
    </div>
  );
}

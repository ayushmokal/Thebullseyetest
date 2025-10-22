export { metadata } from "../components/home-page";

import MarketingLayout from "./(marketing)/layout";
import MarketingHomePage from "../components/home-page";

export default function HomePage() {
  return (
    <MarketingLayout>
      <MarketingHomePage />
    </MarketingLayout>
  );
}

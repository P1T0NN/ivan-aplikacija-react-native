// COMPONENTS
import { HomeClimb } from "@/components/pages/(protected)/(tabs)/index/home-climb";
import { HomeExampleProvider } from "@/components/pages/(protected)/(tabs)/index/home-example-provider";
import { HomeHero } from "@/components/pages/(protected)/(tabs)/index/home-hero";
import { HomeRoles } from "@/components/pages/(protected)/(tabs)/index/home-roles";
import { HomeScrollView } from "@/components/pages/(protected)/(tabs)/index/home-scroll-view";
import { HomeSell } from "@/components/pages/(protected)/(tabs)/index/home-sell";
import { HomeStart } from "@/components/pages/(protected)/(tabs)/index/home-start";
import { HomeTeamRace } from "@/components/pages/(protected)/(tabs)/index/home-team-race";

// The Home tab: explains the app by letting the user try it. They record sales in a made-up organization and see everything
// react: the total, their place, their team's place, and the prize. All with the app's own components, and only on the phone:
// it asks Rust for nothing.
export default function HomePage() {
    return (
        <HomeExampleProvider>
            <HomeScrollView>
                <HomeHero />
                <HomeSell />
                <HomeClimb />
                <HomeTeamRace />
                <HomeRoles />
                <HomeStart />
            </HomeScrollView>
        </HomeExampleProvider>
    );
}

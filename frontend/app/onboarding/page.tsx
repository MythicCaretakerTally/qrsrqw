// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { redirect } from "next/navigation";
import { onboardingStepPath } from "@/lib/setup-readiness";
import { loadOnboardingContext } from "@/lib/onboarding-server";

export default async function OnboardingIndexPage() {
	const { readiness } = await loadOnboardingContext();

	redirect(
		readiness.requiredReady ? "/broker-connections" : onboardingStepPath("welcome"),
	);
}

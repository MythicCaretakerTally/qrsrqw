// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { BrokerStep } from "@/components/onboarding/onboarding-forms";
import { requireOnboardingStep } from "@/lib/onboarding-server";

export default async function OnboardingBrokerPage() {
    const { data } = await requireOnboardingStep("broker");

    return <BrokerStep data={data} />;
}

import { ARTISANS, getDistrict } from "@/lib/data";
import { VoiceAgent, type ArtisanOption } from "@/components/voice-agent";
import { llmConfigured } from "@/lib/llm";

export const metadata = {
  title: "Artisan Agent",
  description:
    "A vernacular voice assistant in Hindi, Awadhi and Bhojpuri for the ODOP artisans of Uttar Pradesh.",
};

export default function AgentPage() {
  const artisans: ArtisanOption[] = ARTISANS.map((a) => ({
    id: a.id,
    name: a.name,
    craft: a.craft,
    districtName: getDistrict(a.districtId)?.name || a.districtId,
    bio: a.bio,
  }));

  return <VoiceAgent artisans={artisans} llmLive={llmConfigured()} />;
}

import { createFileRoute } from "@tanstack/react-router";
import { GameGbee } from "@/components/gbee/GameGbee";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <GameGbee />;
}
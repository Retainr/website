import type { APIRoute } from "astro";
import task from "@/data/local-trial.txt?raw";

export const GET: APIRoute = () =>
  new Response(task, { headers: { "Content-Type": "text/plain; charset=utf-8" } });

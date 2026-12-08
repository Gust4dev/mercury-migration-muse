import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import { AppNavigation, AppProviders } from "./App";
import { fetchPublicIndicators } from "./lib/institutional/indicators";
import { fetchPublicInitiatives } from "./lib/institutional/initiatives";
import { GLP_PRERENDER_PATH, serializePrerenderState } from "./lib/prerender";
export { injectGlpPrerender } from "./lib/prerender";

export async function renderGlp() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ["public-institutional-indicators", GLP_PRERENDER_PATH],
      queryFn: () => fetchPublicIndicators(GLP_PRERENDER_PATH),
    }),
    queryClient.prefetchQuery({
      queryKey: ["public-institutional-initiatives", "glp"],
      queryFn: () => fetchPublicInitiatives("glp"),
    }),
  ]);

  const indicators = queryClient.getQueryData<unknown[]>(["public-institutional-indicators", GLP_PRERENDER_PATH]);
  const initiatives = queryClient.getQueryData<unknown[]>(["public-institutional-initiatives", "glp"]);
  if (!indicators?.length || !initiatives?.length) {
    throw new Error("Build interrompido: indicadores ou iniciativas públicas essenciais da Mercury GLP estão vazios.");
  }

  const helmetContext: Record<string, unknown> = {};
  const body = renderToString(
    <HelmetProvider context={helmetContext}>
      <AppProviders queryClient={queryClient}>
        <StaticRouter location={GLP_PRERENDER_PATH}>
          <AppNavigation />
        </StaticRouter>
      </AppProviders>
    </HelmetProvider>,
  );

  const helmet = (helmetContext as { helmet?: {
    title: { toString: () => string };
    meta: { toString: () => string };
    link: { toString: () => string };
    script: { toString: () => string };
  } }).helmet;
  if (!helmet) throw new Error("Build interrompido: metadados da Mercury GLP não foram gerados.");

  const head = [helmet.title, helmet.meta, helmet.link, helmet.script]
    .map((part) => part.toString())
    .join("\n");
  const environmentHead = process.env.VERCEL_ENV === "preview"
    ? head.replace(/(<meta data-rh="true" name="(?:robots|googlebot)" content=")[^"]*(")/g, '$1noindex, nofollow$2')
    : head;

  return {
    body,
    head: environmentHead,
    serializedState: serializePrerenderState(dehydrate(queryClient)),
  };
}

// Components registered here are loaded only by the development preview
// route. Keep this registry behind a dynamic import in that route so an
// unpublished story and its imported assets never enter production output.
const previewLoaders = {
  passkey: () => import('../components/features/PasskeySceneOne.astro'),
};

export const developmentPreviewSlugs = Object.keys(previewLoaders);

export async function loadDevelopmentPreview(slug: string) {
  const loader = previewLoaders[slug as keyof typeof previewLoaders];
  return loader ? (await loader()).default : null;
}

import { handleContactSubmission, ContactEnv } from './contactHandler';

export async function onRequestPost(context: {
  request: Request;
  env: ContactEnv;
}): Promise<Response> {
  return handleContactSubmission(context.request, context.env);
}

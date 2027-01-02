export default defineEventHandler((event) => forward(event, `/admin/candidates/${segment(event, "id")}/assignments`));

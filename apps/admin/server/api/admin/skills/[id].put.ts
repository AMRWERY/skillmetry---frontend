export default defineEventHandler((event) => forward(event, `/admin/skills/${segment(event, "id")}`));

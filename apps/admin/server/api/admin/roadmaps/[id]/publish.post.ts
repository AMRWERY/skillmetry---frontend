export default defineEventHandler((event) => forward(event, `/admin/roadmaps/${segment(event, "id")}/publish`));

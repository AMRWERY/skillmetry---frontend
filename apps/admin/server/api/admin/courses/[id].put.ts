export default defineEventHandler((event) => forward(event, `/admin/courses/${segment(event, "id")}`));

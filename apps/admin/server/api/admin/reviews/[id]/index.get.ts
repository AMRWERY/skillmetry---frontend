export default defineEventHandler((event) => forward(event, `/admin/reviews/${segment(event, "id")}`));

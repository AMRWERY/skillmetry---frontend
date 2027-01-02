export default defineEventHandler((event) => forward(event, `/admin/questions/${segment(event, "id")}/status`));

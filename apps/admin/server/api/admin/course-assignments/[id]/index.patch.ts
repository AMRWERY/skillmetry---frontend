export default defineEventHandler((event) => forward(event, `/admin/course-assignments/${segment(event, "id")}`));

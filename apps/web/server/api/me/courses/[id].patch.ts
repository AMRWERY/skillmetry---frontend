export default defineEventHandler((event) => forward(event, `/me/courses/${segment(event, "id")}`));

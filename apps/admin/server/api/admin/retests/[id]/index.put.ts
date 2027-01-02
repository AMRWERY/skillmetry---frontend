export default defineEventHandler((event) => forward(event, `/admin/retests/${segment(event, "id")}`));

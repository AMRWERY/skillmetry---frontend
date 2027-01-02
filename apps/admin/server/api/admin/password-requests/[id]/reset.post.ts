export default defineEventHandler((event) => forward(event, `/admin/password-requests/${segment(event, "id")}/reset`));

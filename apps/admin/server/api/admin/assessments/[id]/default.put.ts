export default defineEventHandler((event) => forward(event, `/admin/assessments/${segment(event, "id")}/default`));

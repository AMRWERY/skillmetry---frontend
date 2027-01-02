export default defineEventHandler((event) => forward(event, `/me/assessments/${segment(event, "id")}/attempt`));

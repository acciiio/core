import { devOnly } from "@/app/routes/dev-only";
import { LabRecordsPage } from "@/pages/lab";
export default devOnly(LabRecordsPage);

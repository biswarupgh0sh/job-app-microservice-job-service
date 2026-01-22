import express from "express";
import { isAuth } from "../middleware/auth.js";
import uploadFile from "../middleware/multer.js";
import { createCompany, createJob, deleteCompany, getAllActiveJobs, getAllApplicationForRecruiter, getAllCompanies, getCompanyDetails, getSingleJob, updateApplication, updateJob } from "../controllers/job.js";

const router = express.Router();

router.delete("/company/:companyId", isAuth, deleteCompany);
router.post("/company/new", isAuth, uploadFile, createCompany);
router.put("/:jobId", isAuth, updateJob);
router.post("/new", isAuth, createJob);
router.get("/company/all", isAuth, getAllCompanies);
router.get("/company/:id", isAuth, getCompanyDetails);
router.get("/all", getAllActiveJobs);
router.get("/:jobId", getSingleJob);
router.get("/application/:jobId", isAuth, getAllApplicationForRecruiter);
router.put("/application/update/:id", isAuth, updateApplication)

export default router;
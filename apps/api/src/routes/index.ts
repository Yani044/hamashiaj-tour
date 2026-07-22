import { Router } from "express";
import { accommodationsRouter } from "../modules/accommodations/accommodations.routes";
import { authRouter } from "../modules/auth/auth.routes";
import { categoriesRouter } from "../modules/categories/categories.routes";
import { dashboardRouter } from "../modules/dashboard/dashboard.routes";
import { destinationsRouter } from "../modules/destinations/destinations.routes";
import { excursionsRouter } from "../modules/excursions/excursions.routes";
import { groupTripsRouter } from "../modules/group-trips/group-trips.routes";
import { imagesRouter } from "../modules/images/images.routes";
import { inquiriesRouter } from "../modules/inquiries/inquiries.routes";
import { packagesRouter } from "../modules/packages/packages.routes";
import { promotionsRouter } from "../modules/promotions/promotions.routes";
import { reviewsRouter } from "../modules/reviews/reviews.routes";
import { searchRouter } from "../modules/search/search.routes";
import { servicesRouter } from "../modules/services/services.routes";
import { siteConfigRouter } from "../modules/site-config/site-config.routes";
import { sitemapRouter } from "../modules/sitemap/sitemap.routes";

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.json({ success: true, data: { status: "ok" } });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/destinations", destinationsRouter);
apiRouter.use("/categories", categoriesRouter);
apiRouter.use("/services", servicesRouter);
apiRouter.use("/accommodations", accommodationsRouter);
apiRouter.use("/excursions", excursionsRouter);
apiRouter.use("/group-trips", groupTripsRouter);
apiRouter.use("/packages", packagesRouter);
apiRouter.use("/promotions", promotionsRouter);
apiRouter.use("/images", imagesRouter);
apiRouter.use("/inquiries", inquiriesRouter);
apiRouter.use("/reviews", reviewsRouter);
apiRouter.use("/search", searchRouter);
apiRouter.use("/site-config", siteConfigRouter);
apiRouter.use("/dashboard", dashboardRouter);
apiRouter.use("/sitemap", sitemapRouter);

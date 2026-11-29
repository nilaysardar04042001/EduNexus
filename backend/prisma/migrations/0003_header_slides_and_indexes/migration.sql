-- CreateTable: HeaderSlide
CREATE TABLE IF NOT EXISTS "HeaderSlide" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "themeKey" TEXT NOT NULL,
    "variant" INTEGER NOT NULL DEFAULT 0,
    "eyebrow" TEXT NOT NULL,
    "headingPrefix" TEXT NOT NULL,
    "headingHighlight" TEXT NOT NULL,
    "subheading" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "cardsSectionTitle" TEXT NOT NULL,
    "cardsTabLabel" TEXT NOT NULL,
    "pointsSectionTitle" TEXT NOT NULL,
    "pointsTabLabel" TEXT NOT NULL,
    "closingLead" TEXT NOT NULL,
    "mottoBrand" TEXT NOT NULL DEFAULT 'EduNexus',
    "mottoTagline" TEXT NOT NULL,
    "primaryCtaLabel" TEXT NOT NULL,
    "primaryCtaHref" TEXT NOT NULL,
    "primaryCtaIcon" TEXT NOT NULL,
    "secondaryCtaLabel" TEXT NOT NULL,
    "secondaryCtaHref" TEXT NOT NULL,
    "secondaryCtaIcon" TEXT NOT NULL,
    "mediaPublicId" TEXT,
    "mediaVersion" TEXT,
    "mediaExtension" TEXT,
    "mediaAspect" TEXT,
    "mediaAlt" TEXT,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable: HeaderSlideCard
CREATE TABLE IF NOT EXISTS "HeaderSlideCard" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slideId" TEXT NOT NULL,
    "itemKey" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "tag" TEXT,
    "description" TEXT NOT NULL,
    "iconKey" TEXT NOT NULL,
    "accentKey" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "HeaderSlideCard_slideId_fkey" FOREIGN KEY ("slideId") REFERENCES "HeaderSlide" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable: HeaderSlidePoint
CREATE TABLE IF NOT EXISTS "HeaderSlidePoint" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slideId" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "HeaderSlidePoint_slideId_fkey" FOREIGN KEY ("slideId") REFERENCES "HeaderSlide" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "HeaderSlide_slug_key" ON "HeaderSlide"("slug");
CREATE INDEX IF NOT EXISTS "HeaderSlide_isPublished_sortOrder_idx" ON "HeaderSlide"("isPublished", "sortOrder");
CREATE INDEX IF NOT EXISTS "HeaderSlideCard_slideId_sortOrder_idx" ON "HeaderSlideCard"("slideId", "sortOrder");
CREATE INDEX IF NOT EXISTS "HeaderSlidePoint_slideId_sortOrder_idx" ON "HeaderSlidePoint"("slideId", "sortOrder");
CREATE INDEX IF NOT EXISTS "Course_isPublished_sortOrder_idx" ON "Course"("isPublished", "sortOrder");

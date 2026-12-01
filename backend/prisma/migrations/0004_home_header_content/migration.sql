-- CreateTable: HomeHeaderConfig
CREATE TABLE IF NOT EXISTS "HomeHeaderConfig" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "platformBadge" TEXT NOT NULL,
    "versionLabel" TEXT NOT NULL,
    "statusLabel" TEXT NOT NULL,
    "welcomeText" TEXT NOT NULL,
    "brandName" TEXT NOT NULL DEFAULT 'EduNexus',
    "primaryHeading" TEXT NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "typewriterKicker" TEXT NOT NULL,
    "heroMediaPublicId" TEXT NOT NULL,
    "heroMediaVersion" TEXT NOT NULL,
    "heroMediaExtension" TEXT NOT NULL DEFAULT 'png',
    "heroMediaAlt" TEXT NOT NULL,
    "bgMediaPublicId" TEXT NOT NULL,
    "bgMediaVersion" TEXT NOT NULL,
    "bgMediaExtension" TEXT NOT NULL DEFAULT 'jpg',
    "slogan" TEXT NOT NULL,
    "aboutKicker" TEXT NOT NULL,
    "aboutHeading" TEXT NOT NULL,
    "valueHeading" TEXT NOT NULL,
    "highlightsKicker" TEXT NOT NULL,
    "highlightsHeading" TEXT NOT NULL,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable: HomeHeaderItem
CREATE TABLE IF NOT EXISTS "HomeHeaderItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "headerId" TEXT NOT NULL,
    "groupKey" TEXT NOT NULL,
    "itemKey" TEXT,
    "label" TEXT,
    "title" TEXT,
    "description" TEXT,
    "iconKey" TEXT,
    "accentKey" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "HomeHeaderItem_headerId_fkey" FOREIGN KEY ("headerId") REFERENCES "HomeHeaderConfig" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable: HomeHeaderValuePillar
CREATE TABLE IF NOT EXISTS "HomeHeaderValuePillar" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "headerId" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "HomeHeaderValuePillar_headerId_fkey" FOREIGN KEY ("headerId") REFERENCES "HomeHeaderConfig" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable: HomeHeaderAction
CREATE TABLE IF NOT EXISTS "HomeHeaderAction" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "headerId" TEXT NOT NULL,
    "itemKey" TEXT NOT NULL,
    "sectionId" TEXT NOT NULL,
    "href" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "variant" TEXT NOT NULL,
    "iconKey" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "HomeHeaderAction_headerId_fkey" FOREIGN KEY ("headerId") REFERENCES "HomeHeaderConfig" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable: HomeHeaderHighlight
CREATE TABLE IF NOT EXISTS "HomeHeaderHighlight" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "headerId" TEXT NOT NULL,
    "itemKey" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "iconKey" TEXT NOT NULL,
    "accentKey" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "HomeHeaderHighlight_headerId_fkey" FOREIGN KEY ("headerId") REFERENCES "HomeHeaderConfig" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "HomeHeaderConfig_slug_key" ON "HomeHeaderConfig"("slug");
CREATE INDEX IF NOT EXISTS "HomeHeaderConfig_isPublished_slug_idx" ON "HomeHeaderConfig"("isPublished", "slug");
CREATE INDEX IF NOT EXISTS "HomeHeaderItem_headerId_groupKey_sortOrder_idx" ON "HomeHeaderItem"("headerId", "groupKey", "sortOrder");
CREATE INDEX IF NOT EXISTS "HomeHeaderValuePillar_headerId_sortOrder_idx" ON "HomeHeaderValuePillar"("headerId", "sortOrder");
CREATE INDEX IF NOT EXISTS "HomeHeaderAction_headerId_sortOrder_idx" ON "HomeHeaderAction"("headerId", "sortOrder");
CREATE INDEX IF NOT EXISTS "HomeHeaderHighlight_headerId_sortOrder_idx" ON "HomeHeaderHighlight"("headerId", "sortOrder");

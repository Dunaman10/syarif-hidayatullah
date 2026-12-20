import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const siteSettings = pgTable("site_settings", {
  id: uuid("id").primaryKey().defaultRandom(),
  fullName: text("full_name").notNull().default("Syarif Hidayatullah"),
  roleTitle: text("role_title")
    .notNull()
    .default("Full-Stack Developer & UI/UX Designer"),
  bio: text("bio").notNull(),
  email: text("email").notNull(),
  githubUrl: text("github_url"),
  linkedinUrl: text("linkedin_url"),
  fiverrUrl: text("fiverr_url"),
  cvUrl: text("cv_url").default("/cv.pdf"),
  avatarUrl: text("avatar_url").default("/profil.png"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const skills = pgTable("skills", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  iconUrl: text("icon_url"),
  orderIndex: integer("order_index").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  slug: text("slug").unique(),
  subtitle: text("subtitle"),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  techStack: text("tech_stack").array().notNull().default([]),
  demoUrl: text("demo_url"),
  githubUrl: text("github_url"),
  status: text("status").notNull().default("completed"),
  progress: integer("progress").notNull().default(100),
  isFeatured: boolean("is_featured").default(false),
  orderIndex: integer("order_index").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const certificateCategories = pgTable("certificate_categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(),
  categoryType: text("category_type").notNull().default("Certification"),
  description: text("description"),
  orderIndex: integer("order_index").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const certificates = pgTable("certificates", {
  id: uuid("id").primaryKey().defaultRandom(),
  categoryId: uuid("category_id").references(() => certificateCategories.id, {
    onDelete: "cascade",
  }),
  title: text("title").notNull(),
  level: text("level").default("Beginner"),
  pdfUrl: text("pdf_url"),
  orderIndex: integer("order_index").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

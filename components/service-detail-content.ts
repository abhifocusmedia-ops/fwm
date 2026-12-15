// Compatibility exports: edit individual files in service-content instead.
import { serviceContent } from "./service-content";
import type {
  ServiceDetailData,
  ServicePageExtra,
  ImpactMetric,
} from "./service-content/types";
export type {
  DeliverableItem,
  ProcessStepItem,
  ServiceDetailData,
  ServicePageExtra,
  ImpactMetric,
  ServiceContent,
} from "./service-content/types";

export const serviceDetailContent: Record<string, ServiceDetailData> =
  Object.fromEntries(
    Object.entries(serviceContent).map(([slug, item]) => [slug, item.detail]),
  );
export const servicePageExtra: Record<string, ServicePageExtra> =
  Object.fromEntries(
    Object.entries(serviceContent).map(([slug, item]) => [slug, item.extra]),
  );
export const serviceImpactMetrics: Record<string, ImpactMetric[]> =
  Object.fromEntries(
    Object.entries(serviceContent).map(([slug, item]) => [slug, item.metrics]),
  );
export const strategyImpactTags = serviceContent.strategy.impactTags ?? [];

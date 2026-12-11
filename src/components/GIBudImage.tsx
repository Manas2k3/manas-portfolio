import Image from "next/image";

export default function GIBudImage({ eager = false }: { eager?: boolean }) {
  return (
    <Image
      src="/FeatureGraphic-GI-Bud.png"
      alt="GI Bud’s published Google Play feature graphic"
      width={1024}
      height={500}
      sizes="(max-width: 760px) 90vw, 540px"
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className="project-image"
    />
  );
}

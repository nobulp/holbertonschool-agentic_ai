function SectionTitle({
    title,
    highlight,
    as: Tag = "h2",
    highlightClassName = ""
}) {
    const size = Tag === "h1"
        ? "text-5xl md:text-7xl"
        : "text-4xl md:text-5xl";

    return (
        <Tag className={`${size} font-black tracking-tight leading-none`}>
            {title}
            <span className={`text-violet-300 ${highlightClassName}`}>
                {highlight}
            </span>
        </Tag>
    )
}

export default SectionTitle
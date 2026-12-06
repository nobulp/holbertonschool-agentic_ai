function SectionTitle({ title, highlight, as: Tag = "h2", highlightClassName = "" }) {
    return (
        <Tag className="text-5xl md:text-7xl font-black tracking-tight leading-none">
            {title}<span className={`text-violet-300 ${highlightClassName}`}>{highlight}</span>
        </Tag>
    )
}

export default SectionTitle
function SocialLink({ href, label, icon }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:border-violet-500"
        >
            <i className={`bi ${icon}`} aria-hidden="true"></i>
        </a>
    )
}

export default SocialLink
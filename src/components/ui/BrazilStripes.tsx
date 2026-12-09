const COLORS = ["#009C3B", "#FFDF00", "#002776"]

const BrazilStripes = () => (
    <div className="flex overflow-hidden rounded-full" aria-label="Brasil" role="img">
        {COLORS.map((color) => (
            <span key={color} className="block h-1 w-3" style={{ background: color }} />
        ))}
    </div>
)

export default BrazilStripes

import { useLocation, Link } from 'react-router-dom';

export default function PageNotFound({}) {
    const location = useLocation();
    const pageName = location.pathname.substring(1);

    return (
        <div className="min-h-screen bg-black text-white font-text flex flex-col justify-center items-center p-6 relative overflow-hidden">
            {/* Gradient background */}
            <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            
            <div className="relative max-w-[600px] w-full text-center space-y-8">
                {/* 404 Code */}
                <div className="space-y-4">
                    <h1 className="font-display text-[clamp(64px,10vw,120px)] leading-none font-black text-primary">
                        404
                    </h1>
                    <div className="h-px w-24 bg-primary/30 mx-auto" />
                </div>
                
                {/* Message */}
                <div className="space-y-4">
                    <h2 className="font-display text-[clamp(28px,4vw,48px)] leading-tight font-black uppercase tracking-tight">
                        Страница не <span className="text-primary">найдена</span>
                    </h2>
                    <p className="text-base text-white/60 leading-relaxed">
                        Страница <span className="text-primary font-semibold">"{pageName}"</span> не существует или была удалена.
                    </p>
                </div>
                
                
                {/* Action Button */}
                <div className="pt-4">
                    <Link 
                        to="/" 
                        className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
                    >
                        На главную
                    </Link>
                </div>
            </div>
        </div>
    )
}
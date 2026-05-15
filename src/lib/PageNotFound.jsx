import { useLocation, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Phone, Send, Mail } from 'lucide-react';

export default function PageNotFound({}) {
    const location = useLocation();
    const pageName = location.pathname.substring(1);

    const { data: authData, isFetched } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try {
                const user = await base44.auth.me();
                return { user, isAuthenticated: true };
            } catch (error) {
                return { user: null, isAuthenticated: false };
            }
        }
    });
    
    return (
        <div className="min-h-screen bg-black text-white font-text flex flex-col relative overflow-hidden">
            {/* Gradient background */}
            <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            
            {/* Main content */}
            <div className="flex-1 flex flex-col justify-center items-center p-6">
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

                    {/* Contacts */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left space-y-3">
                        <p className="text-xs uppercase tracking-widest text-white/35 font-semibold mb-4">Нужна помощь? Напишите нам</p>
                        <a href="tel:+79933433411" className="flex items-center gap-3 text-sm text-white/70 hover:text-primary transition-colors">
                            <Phone className="w-4 h-4 text-primary shrink-0" />
                            +7 993 343 3411
                        </a>
                        <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-white/70 hover:text-primary transition-colors">
                            <Send className="w-4 h-4 text-primary shrink-0" />
                            Telegram поддержка
                        </a>
                        <a href="mailto:info@vidmk.ru" className="flex items-center gap-3 text-sm text-white/70 hover:text-primary transition-colors">
                            <Mail className="w-4 h-4 text-primary shrink-0" />
                            info@vidmk.ru
                        </a>
                    </div>
                    
                    {/* Admin Note */}
                    {isFetched && authData.isAuthenticated && authData.user?.role === 'admin' && (
                        <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
                            <p className="text-sm text-primary font-semibold mb-1">Админ-заметка</p>
                            <p className="text-sm text-white/50">
                                Эта страница не реализована. Попроси AI создать её в чате.
                            </p>
                        </div>
                    )}
                    
                    {/* Action Button */}
                    <div className="pt-2">
                        <Link 
                            to="/" 
                            className="inline-flex items-center gap-2 bg-primary text-black font-bold text-base px-10 py-4 rounded-full uppercase tracking-wider hover:bg-white transition-colors"
                        >
                            На главную
                        </Link>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="relative border-t border-white/10 py-8 px-6">
                <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
                    <a href="/creators" className="font-display font-black text-base text-white hover:text-primary transition-colors tracking-tight">
                        VidMK<span className="text-primary">26</span>
                    </a>
                    <span>© 2026 VidMK. Все права защищены.</span>
                    <div className="flex items-center gap-4">
                        <a href="tel:+79933433411" className="hover:text-primary transition-colors">+7 993 343 3411</a>
                        <a href="https://t.me/VidMK_support" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Поддержка</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}
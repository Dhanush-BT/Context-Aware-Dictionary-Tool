const { useState, useEffect, useRef } = React;

// -------------------------------------------------------------
// Component: Tooltip
// -------------------------------------------------------------
const Tooltip = ({ x, y, bottom = y + 20, term, definition, example }) => {
    const tooltipRef = useRef(null);
    const [positioned, setPositioned] = useState(false);
    const [clampedPosition, setClampedPosition] = useState({ left: x, top: y - 10, isFlipped: false });
    const [arrowOffset, setArrowOffset] = useState(0);

    useEffect(() => {
        if (!tooltipRef.current) return;
        const rect = tooltipRef.current.getBoundingClientRect();
        
        // Calculate bounded X position
        let newLeft = x;
        let newArrowOffset = 0;
        
        const actualWidth = Math.min(340, window.innerWidth - 20);
        const halfWidth = actualWidth / 2;
        const margin = 10; // 10px padding from screen edge
        
        if (x - halfWidth < margin) {
            // Clamping to left edge
            newLeft = halfWidth + margin;
            newArrowOffset = x - newLeft; // Shift arrow left
        } else if (x + halfWidth > window.innerWidth - margin) {
            // Clamping to right edge
            newLeft = window.innerWidth - halfWidth - margin;
            newArrowOffset = x - newLeft; // Shift arrow right
        }

let newTop = y - 10;
        let isFlipped = false;
        
        // Check if tooltip overflows top of screen
        if (y - rect.height < margin) {
            newTop = bottom + 10; // place below the word
            isFlipped = true;
        }

        setClampedPosition({ left: newLeft, top: newTop, isFlipped });
        setArrowOffset(Math.max(Math.min(newArrowOffset, halfWidth - 30), -halfWidth + 30));
        setPositioned(true);
    }, [x, y, bottom, term]);

    return (
        <div 
            ref={tooltipRef}
            className={`fixed z-50 pointer-events-none transition-opacity duration-200 ${positioned ? 'opacity-100' : 'opacity-0'}`} 
            style={{ 
                top: `${clampedPosition.top}px`, 
                left: `${clampedPosition.left}px`, 
                transform: clampedPosition.isFlipped ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
                width: '100%',
                maxWidth: '340px'
            }}
        >
            {/* Pointer Arrow Top */}
            {clampedPosition.isFlipped && (
                <div className="w-full flex justify-center -mb-px pointer-events-none relative z-10">
                    <div 
                        className="w-4 h-4 bg-white dark:bg-slate-900 rotate-45 border-l border-t border-slate-100 dark:border-slate-700 shadow-sm relative z-10"
                        style={{ transform: `translateX(${arrowOffset}px) rotate(45deg)` }}
                    ></div>
                </div>
            )}

            {/* Tooltip Card */}
            <div className="w-full bg-white dark:bg-slate-900 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-slate-100 dark:border-slate-700 overflow-hidden pointer-events-auto">
                {/* Header with AI Indicator */}
                <div className="px-5 pt-5 flex justify-between items-start">
                    <h3 className="text-primary text-xl font-bold tracking-tight">{term}</h3>
                    <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                        <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider">AI Insight</span>
                    </div>
                </div>
                {/* Definition */}
                <div className="px-5 py-3">
                    <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                        {definition}
                    </p>
                </div>
                {/* Divider */}
                <div className="mx-5 border-t border-slate-100 dark:border-slate-800"></div>
                {/* Example Section */}
                <div className="px-5 py-4 bg-slate-50/50 dark:bg-slate-800/50">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="material-symbols-outlined text-slate-400 text-sm">lightbulb</span>
                        <span className="text-slate-400 dark:text-slate-500 text-xs font-semibold uppercase tracking-widest">Example</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm italic">
                        {example}
                    </p>
                </div>
                {/* Action Bar */}
                <div className="px-5 py-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <button className="text-primary text-xs font-semibold hover:underline flex items-center gap-1 cursor-pointer">
                        <span>Read Full Analysis</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                    <div className="flex gap-2">
                        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer">
                            <span className="material-symbols-outlined text-lg">thumb_up</span>
                        </button>
                        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer">
                            <span className="material-symbols-outlined text-lg">bookmark</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Pointer Arrow Bottom */}
            {!clampedPosition.isFlipped && (
                <div className="w-full flex justify-center -mt-px pointer-events-none relative z-10">
                    <div 
                        className="w-4 h-4 bg-white dark:bg-slate-900 rotate-45 border-r border-b border-slate-100 dark:border-slate-700 shadow-sm relative z-10"
                        style={{ transform: `translateX(${arrowOffset}px) rotate(45deg)` }}
                    ></div>
                </div>
            )}
        </div>
    );
};

// -------------------------------------------------------------
// Component: Landing Page
// -------------------------------------------------------------
const LandingPage = ({ onUpload }) => {
    const fileInputRef = React.useRef(null);

    const handleUploadClick = () => {
        if(fileInputRef.current) fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            onUpload(file);
        }
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
            <div className="layout-container flex h-full grow flex-col">
                {/* Navigation */}
                <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50 px-6 md:px-20 py-4">
                    <div className="flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined text-3xl font-bold">menu_book</span>
                        <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight">AI Reader</h2>
                    </div>
                    <div className="flex flex-1 justify-end items-center gap-4 md:gap-10">
                        <nav className="hidden md:flex items-center gap-8">
                            <a className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#">Home</a>
                            <a className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#">Features</a>
                            <a className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#">About</a>
                        </nav>
                        <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center">
                            <span className="material-symbols-outlined">light_mode</span>
                        </button>
                        <button onClick={() => onUpload()} className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                            <span>Get Started</span>
                        </button>
                    </div>
                </header>

                <main className="flex-1">
                    {/* Hero Section */}
                    <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 md:py-24">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div className="flex flex-col gap-8">
                                <div className="flex flex-col gap-4">
                                    <h1 className="text-slate-900 dark:text-white text-5xl md:text-6xl font-black leading-[1.1] tracking-tight">
                                        Understand Any PDF Instantly with <span className="text-primary">AI</span>
                                    </h1>
                                    <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl font-normal leading-relaxed max-w-lg">
                                        Upload a document and get instant explanations for complex words and paragraphs as you read. The smartest PDF reader for researchers, students, and professionals.
                                    </p>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button onClick={() => onUpload()} className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-white text-base font-bold shadow-xl shadow-primary/25 transition-transform hover:scale-[1.05]">
                                        <span>Start Reading Now</span>
                                    </button>
                                    <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-base font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                        <span>See Demo</span>
                                    </button>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-slate-500">
                                    <div className="flex -space-x-2">
                                        <div className="size-8 rounded-full bg-slate-200 border-2 border-white dark:border-background-dark flex items-center justify-center text-[10px] font-bold">JD</div>
                                        <div className="size-8 rounded-full bg-primary/20 border-2 border-white dark:border-background-dark flex items-center justify-center text-[10px] font-bold text-primary">AI</div>
                                        <div className="size-8 rounded-full bg-slate-300 border-2 border-white dark:border-background-dark flex items-center justify-center text-[10px] font-bold text-slate-600">MT</div>
                                    </div>
                                    <span>Trusted by 10,000+ researchers</span>
                                </div>
                            </div>
                            {/* Hero Image / Mockup */}
                            <div className="relative pointer-events-none">
                                <div className="w-full aspect-[4/3] rounded-xl bg-white dark:bg-slate-800 shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden relative group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
                                    {/* Mockup Content Simulation */}
                                    <div className="p-8 space-y-4">
                                        <div className="h-4 w-3/4 bg-slate-100 dark:bg-slate-700 rounded"></div>
                                        <div className="h-4 w-full bg-slate-100 dark:bg-slate-700 rounded"></div>
                                        <div className="h-4 w-5/6 bg-slate-100 dark:bg-slate-700 rounded"></div>
                                        <div className="h-4 w-4/6 bg-primary/10 rounded border-l-4 border-primary p-4 h-auto my-8">
                                            <p className="text-xs text-primary font-bold mb-1">AI INSIGHT</p>
                                            <p className="text-sm text-slate-700 dark:text-slate-300 italic">"This equation represents the fundamental relationship between entropy and information gain in neural architectures..."</p>
                                        </div>
                                        <div className="h-4 w-full bg-slate-100 dark:bg-slate-700 rounded"></div>
                                        <div className="h-4 w-2/3 bg-slate-100 dark:bg-slate-700 rounded"></div>
                                    </div>
                                    <div className="absolute bottom-6 right-6 size-12 bg-primary rounded-full flex items-center justify-center text-white shadow-xl">
                                        <span className="material-symbols-outlined">psychology</span>
                                    </div>
                                </div>
                                {/* Floating Tooltip Simulation */}
                                <div className="absolute -top-6 -right-6 md:top-12 md:-right-12 bg-white dark:bg-slate-900 p-4 rounded-lg shadow-2xl border border-primary/20 max-w-[200px] hidden md:block">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="material-symbols-outlined text-primary text-sm">auto_awesome</span>
                                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Simplified</span>
                                    </div>
                                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">Think of this as a digital librarian that explains everything in plain English.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Features Section */}
                    <section className="bg-white dark:bg-background-dark py-24">
                        <div className="max-w-7xl mx-auto px-6 md:px-20">
                            <div className="flex flex-col gap-4 mb-16">
                                <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold tracking-tight">Features Built for Deep Learning</h2>
                                <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl">Unlock deeper understanding with our suite of AI-powered analysis tools designed for high-density reading.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {/* Feature 1 */}
                                <div className="group flex flex-col gap-6 p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light/50 dark:bg-slate-900/50 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all">
                                    <div className="size-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                        <span className="material-symbols-outlined">spellcheck</span>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <h3 className="text-slate-900 dark:text-white text-xl font-bold">Instant Definitions</h3>
                                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Hover over any word to get a clear, AI-generated definition and context without losing your place.</p>
                                    </div>
                                </div>
                                {/* Feature 2 */}
                                <div className="group flex flex-col gap-6 p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light/50 dark:bg-slate-900/50 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all">
                                    <div className="size-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                        <span className="material-symbols-outlined">summarize</span>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <h3 className="text-slate-900 dark:text-white text-xl font-bold">Simplify the Complex</h3>
                                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Select any paragraph and let our AI break it down into simple, easy-to-understand summaries in real-time.</p>
                                    </div>
                                </div>
                                {/* Feature 3 */}
                                <div className="group flex flex-col gap-6 p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light/50 dark:bg-slate-900/50 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all">
                                    <div className="size-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                        <span className="material-symbols-outlined">school</span>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <h3 className="text-slate-900 dark:text-white text-xl font-bold">Academic Excellence</h3>
                                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Designed for researchers, students, and engineers who need to master difficult material with speed and precision.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* CTA Bottom */}
                    <section className="max-w-7xl mx-auto px-6 md:px-20 py-24">
                        <div className="relative overflow-hidden rounded-2xl bg-slate-900 dark:bg-primary/10 px-8 py-16 text-center shadow-2xl">
                            {/* Abstract Background Decoration */}
                            <div className="absolute inset-0 opacity-10 pointer-events-none">
                                <div className="absolute -top-1/2 -left-1/4 size-[500px] bg-primary rounded-full blur-[100px]"></div>
                                <div className="absolute -bottom-1/2 -right-1/4 size-[500px] bg-indigo-400 rounded-full blur-[100px]"></div>
                            </div>
                            <div className="relative z-10 flex flex-col items-center gap-8">
                                <h2 className="text-white text-4xl md:text-5xl font-black tracking-tight max-w-2xl">
                                    Ready to read smarter?
                                </h2>
                                <p className="text-slate-400 dark:text-slate-300 text-lg max-w-lg">
                                    Join thousands of professionals and students who have transformed their reading workflow.
                                </p>
                                <button onClick={() => onUpload()} className="flex min-w-[240px] cursor-pointer items-center justify-center rounded-lg h-14 px-10 bg-primary text-white text-lg font-bold shadow-xl shadow-primary/30 hover:scale-105 transition-transform">
                                    <span>Open the Handbook</span>
                                </button>
                                <p className="text-slate-500 text-sm">No credit card required. Start with 3 documents for free.</p>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark py-12 px-6 md:px-20 mt-auto">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">menu_book</span>
                            <span className="text-slate-900 dark:text-white font-bold">AI Reader</span>
                        </div>
                        <div className="flex flex-wrap justify-center gap-8">
                            <a className="text-slate-500 hover:text-primary text-sm font-medium transition-colors" href="#">Privacy Policy</a>
                            <a className="text-slate-500 hover:text-primary text-sm font-medium transition-colors" href="#">Terms of Service</a>
                            <a className="text-slate-500 hover:text-primary text-sm font-medium transition-colors" href="#">Contact</a>
                        </div>
                        <p className="text-slate-400 text-sm">© 2024 AI Reader. Built for researchers.</p>
                    </div>
                </footer>
            </div>
        </div>
    );
};

// -------------------------------------------------------------
// Component: PDF Page Renderer
// -------------------------------------------------------------
const PdfPage = ({ pdfDoc, pageNumber, scale = 1.6, isAutoFit = false, className = "", onClick, isThumbnail = false, priority = false, keywords = [], setTooltipData = () => {}, onVisible }) => {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const textLayerRef = useRef(null);
    
    const [page, setPage] = useState(null);
    const [baseViewport, setBaseViewport] = useState(null);
    const [autoFitScale, setAutoFitScale] = useState(1);

    useEffect(() => {
        if (!isAutoFit || isThumbnail || !baseViewport || !containerRef.current) return;
        
        const observer = new ResizeObserver((entries) => {
            for (let entry of entries) {
                const parentWidth = entry.contentRect.width;
                if (parentWidth > 0 && baseViewport.width > 0) {
                    setAutoFitScale(parentWidth / baseViewport.width);
                }
            }
        });
        
        const parent = containerRef.current.parentElement;
        if (parent) observer.observe(parent);
        
        return () => observer.disconnect();
    }, [isAutoFit, isThumbnail, baseViewport]);

    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (!containerRef.current || isThumbnail || priority) {
            setIsVisible(true);
            return;
        }

        // Listen for global page changes if in a disconnected React tree (like Book Mode)
        const handlePageChange = (e) => {
            const current = e.detail;
            if (Math.abs(current - pageNumber) <= 3) {
                setIsVisible(true);
            } else {
                // To eagerly release memory:
                // setIsVisible(false); // But this requires re-rendering logic which might be complex, so let's just use it to gate initial renders.
            }
        };
        window.addEventListener('pdf-page-change', handlePageChange);
        
        // As a fallback for standard scrolling, we keep the intersection observer but we start the initial visibility based on window current page
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                } else if (!window.pageFlipMode) {
                    // if moving out of view in vertical mode, we could unload, but we leave it for now
                }
            },
            { rootMargin: '800px 0px' }
        );
        
        observer.observe(containerRef.current);
        
        // Initial trigger
        if (window.pdfCurrentPage && Math.abs(window.pdfCurrentPage - pageNumber) <= 3) {
            setIsVisible(true);
        }

        return () => {
            window.removeEventListener('pdf-page-change', handlePageChange);
            observer.disconnect();
        };
    }, [isThumbnail, priority, pageNumber]);

    // Initial page load
    useEffect(() => {
        if (!isVisible || !pdfDoc || !containerRef.current) return;
        
        let isMounted = true;
        
        pdfDoc.getPage(pageNumber).then(p => {
            if (!isMounted) return;
            setPage(p);
            // Render at a fixed high-res scale for crispness, CSS will scale it down/up
            const renderScale = isThumbnail ? 0.4 : 2.0;
            setBaseViewport(p.getViewport({ scale: renderScale }));
        });
        
        return () => { 
            isMounted = false; 
        };
    }, [pdfDoc, pageNumber, isThumbnail, isVisible]);

    // Canvas and TextLayer rendering
    useEffect(() => {
        if (!page || !baseViewport || !canvasRef.current) return;
        
        let cancelled = false;

        const offscreenCanvas = document.createElement('canvas');
        offscreenCanvas.width = baseViewport.width;
        offscreenCanvas.height = baseViewport.height;
        const offscreenContext = offscreenCanvas.getContext('2d', { alpha: false });
        
        const renderContext = {
            canvasContext: offscreenContext,
            viewport: baseViewport
        };
        
        const renderTask = page.render(renderContext);
        
        renderTask.promise.then(() => {
            if (cancelled) return;

            if (canvasRef.current) {
                canvasRef.current.src = offscreenCanvas.toDataURL('image/jpeg', 0.9);
            }

            if (!isThumbnail && textLayerRef.current) {
                const textLayerDiv = textLayerRef.current;
                textLayerDiv.innerHTML = ""; // Clear existing text layer
                
                page.getTextContent().then(textContent => {
                    if (cancelled) return;

                    // Normalize broken PDF font ToUnicode ligatures
                    textContent.items.forEach(item => {
                        if (item.str) {
                            item.str = item.str
                                .replace(/Ɵ/g, 'ti') // Common broken 'ti' ligature mapping
                                .replace(/ﬁ/g, 'fi') // Map standard ligatures to ASCII for clean selection
                                .replace(/ﬂ/g, 'fl')
                                .replace(/ﬀ/g, 'ff')
                                .replace(/ﬃ/g, 'ffi')
                                .replace(/ﬄ/g, 'ffl')
                                .replace(/ﬅ/g, 'ft')
                                .replace(/ﬆ/g, 'st');
                        }
                    });

                    const task = window.pdfjsLib.renderTextLayer({
                        textContentSource: textContent,
                        container: textLayerDiv,
                        viewport: baseViewport,
                        textDivs: []
                    });
                    
                    task.promise.then(() => {
                        if (cancelled || isThumbnail || !keywords || keywords.length === 0) return;
                        setTimeout(() => {
                            if (cancelled) return;
                            const spans = textLayerDiv.querySelectorAll('span');
                            spans.forEach(span => {
                                let text = span.innerHTML;
                                let modified = false;
                                
                                keywords.forEach(kw => {
                                    const termRegex = kw.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                                    const regex = new RegExp(`\\b(${termRegex})\\b`, 'gi');
                                    if (regex.test(text)) {
                                        text = text.replace(regex, `<mark class="kw-highlight bg-primary/20 rounded border-b-2 border-primary cursor-pointer hover:bg-primary/30 transition-colors pointer-events-auto relative z-20" style="color: transparent;" data-term="${kw.term}">$1</mark>`);
                                        modified = true;
                                    }
                                });
                                
                                if (modified) span.innerHTML = text;
                            });
                        }, 50); // Small delay to ensure text layer DOM is mounted
                    });
                });
            }
        }).catch(err => {
            if (err.name !== 'RenderingCancelledException') {
                console.error('Render error:', err);
            }
        });

        return () => {
            cancelled = true;
            renderTask.cancel();
        };
    }, [page, baseViewport, isThumbnail]);

    // Calculate smooth scaling
    const renderScale = isThumbnail ? 0.4 : 2.0;
    let currentScale = isThumbnail ? 1 : parseFloat((scale / renderScale).toFixed(4));
    if (isAutoFit && !isThumbnail) {
        currentScale = autoFitScale;
    }

    return (
        <div 
            ref={containerRef}
            className={`relative overflow-hidden ${isThumbnail ? 'w-full object-contain transition-transform group-hover:scale-105' : 'bg-white shadow-xl rounded-[2px] mx-auto'} ${className}`}
            style={{ 
                width: baseViewport ? `${baseViewport.width * currentScale}px` : '100%',
                height: baseViewport ? `${baseViewport.height * currentScale}px` : (isThumbnail ? '140px' : '800px'),
                flexShrink: 0
            }}
            onClick={onClick}
        >
            <div 
                className="absolute top-0 left-0 origin-top-left"
                style={{
                    transform: `scale(${currentScale})`,
                    transition: isThumbnail ? 'none' : 'transform 0.15s ease-out',
                    width: `${baseViewport?.width}px`,
                    height: `${baseViewport?.height}px`
                }}
            >
                <img ref={canvasRef} className="block pointer-events-none relative z-10 bg-white" style={{ width: '100%', height: '100%', transform: 'translateZ(0)' }} alt="" draggable="false" />
                {!isThumbnail && (
                    <div 
                        ref={textLayerRef} 
                        className="textLayer z-20" 
                        style={{ height: `${baseViewport?.height}px`, width: `${baseViewport?.width}px`, opacity: 0.99, '--scale-factor': baseViewport?.scale }}
                    ></div>
                )}
            </div>
        </div>
    );
};

// -------------------------------------------------------------
// Component: PDF Reader
// -------------------------------------------------------------
const PdfReader = ({ onBack }) => {
    const [tooltipData, setTooltipData] = useState(null);

    const [pdfDoc, setPdfDoc] = useState(null);
    const [numPages, setNumPages] = useState(0);
    const [currentPageNumber, setCurrentPageNumber] = useState(1);
    const [loading, setLoading] = useState(false);
    const [zoom, setZoom] = useState(1.5);
    const [isAutoFit, setIsAutoFit] = useState(true);
    const [viewMode, setViewMode] = useState('book'); // 'book' or 'vertical'
    const [pageInput, setPageInput] = useState('1');
    const [keywords, setKeywords] = useState([]);
    
    // PageFlip Component Ref
    const flipBookRootRef = React.useRef(null);
    const pageFlipInstanceRef = React.useRef(null);
    const reactRootsRef = React.useRef([]);
    const mainAreaRef = React.useRef(null);

    // Sync input with external current page changes
    useEffect(() => {
        setPageInput(currentPageNumber.toString());
        
        // Scroll to element in vertical mode
        if (viewMode === 'vertical') {
            const el = document.getElementById(`page-${currentPageNumber}`);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }, [currentPageNumber, viewMode]);

    const handlePageSubmit = (e) => {
        if (e.key === 'Enter' || e.type === 'blur') {
            let parsed = parseInt(pageInput, 10);
            if (isNaN(parsed)) {
                setPageInput(currentPageNumber.toString());
                return;
            }
            parsed = Math.max(1, Math.min(parsed, numPages));
            setCurrentPageNumber(parsed);
            setPageInput(parsed.toString());
        }
    };

    useEffect(() => {
        fetch('./keywords.json')
            .then(res => res.json())
            .then(data => setKeywords(data))
            .catch(err => console.error("Error loading keywords:", err));
    }, []);

    useEffect(() => {
        const handleMouseOver = (e) => {
            const mark = e.target.closest('.kw-highlight');
            if (mark) {
                const term = mark.getAttribute('data-term');
                const kw = keywords.find(k => k.term === term);
                if (kw) {
                    const rect = mark.getBoundingClientRect();
                    setTooltipData({
                        x: rect.left + rect.width / 2,
                        y: rect.top,
                        bottom: rect.bottom,
                        term: kw.term,
                        definition: kw.def,
                        example: ''
                    });
                }
            }
        };
        const handleMouseOut = (e) => {
            if (e.target.closest('.kw-highlight')) setTooltipData(null);
        };

        document.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseout', handleMouseOut);
        return () => {
            document.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseout', handleMouseOut);
        };
    }, [keywords]);

    // Removed Fullscreen Logic
    
    useEffect(() => {
        setLoading(true);
        setPdfDoc(null);
        
        // Hardcode PDF load over network
        const loadingTask = window.pdfjsLib.getDocument({
            url: './Faculty-Recruitment-handbook.pdf',
            cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/',
            cMapPacked: true,
            standardFontDataUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/standard_fonts/',
            disableFontFace: false
        });

        loadingTask.promise.then(pdf => {
            setPdfDoc(pdf);
            setNumPages(pdf.numPages);
            setCurrentPageNumber(1);
            window.pdfCurrentPage = 1;
            setLoading(false);
        }).catch(err => {
            console.error("Error loading hardcoded PDF:", err);
            setLoading(false);
        });
    }, []);

    const handleNext = () => {
        if (currentPageNumber >= numPages) return;
        if (viewMode === 'book' && pageFlipInstanceRef.current) {
            pageFlipInstanceRef.current.flipNext();
        } else {
            setCurrentPageNumber(prev => Math.min(prev + 1, numPages));
        }
    };

    const handlePrev = () => {
        if (currentPageNumber <= 1) return;
        if (viewMode === 'book' && pageFlipInstanceRef.current) {
            pageFlipInstanceRef.current.flipPrev();
        } else {
            setCurrentPageNumber(prev => Math.max(prev - 1, 1));
        }
    };
    
    // Vanilla PageFlip Initialization & React Portal Binding
    useEffect(() => {
        if (viewMode !== 'book' || !pdfDoc || numPages === 0 || !flipBookRootRef.current || !window.St || !window.St.PageFlip) return;
        
        // Clean up previous instance and roots
        if (pageFlipInstanceRef.current) {
            pageFlipInstanceRef.current.destroy();
            pageFlipInstanceRef.current = null;
        }
        reactRootsRef.current.forEach(root => root.unmount());
        reactRootsRef.current = [];
        
        // Clear container
        flipBookRootRef.current.innerHTML = '';
        
        // Generate pure HTML elements for PageFlip to digest safely
        const pageElements = [];
        for (let i = 0; i < numPages; i++) {
            const pageDiv = document.createElement('div');
            pageDiv.className = "page bg-white dark:bg-slate-900 shadow-[inset_0_0_20px_rgba(0,0,0,0.05)]";
            pageElements.push(pageDiv);
        }
        
        // Calculate dynamic dimensions
        const baseWidth = 600 * zoom; 
        const baseHeight = 848 * zoom; // Assuming standard ~A4 aspect ratio mapped to canvas width
        
        const pageFlip = new window.St.PageFlip(flipBookRootRef.current, {
            width: baseWidth, 
            height: baseHeight,
            size: isAutoFit ? 'stretch' : 'fixed',
            minWidth: 300,
            maxWidth: 1000,
            minHeight: 400,
            maxHeight: 1400,
            drawShadow: true,
            showCover: false,
            usePortrait: false,
            flippingTime: 800,
            swipeDistance: 30,
            maxShadowOpacity: 0.3
        });
        
        // Load the empty divs into the Vanilla engine
        pageFlip.loadFromHTML(pageElements);
        pageFlipInstanceRef.current = pageFlip;
        
        // Asynchronously portal our complex React <PdfPage> components into the Vanilla divs
        pageElements.forEach((div, index) => {
            const pageNum = index + 1;
            const root = ReactDOM.createRoot(div);
            reactRootsRef.current.push(root);
            
            // Render without priority={true} so IntersectionObserver keeps memory clean
            root.render(
                <div className="w-full h-full flex justify-center items-center overflow-hidden cursor-grab active:cursor-grabbing">
                    <PdfPage 
                        pdfDoc={pdfDoc} 
                        pageNumber={pageNum} 
                        scale={zoom} 
                        isAutoFit={true} // Let PageFlip wrapper control physical size
                        keywords={keywords} 
                        setTooltipData={setTooltipData} 
                        priority={false} 
                    />
                </div>
            );
        });
        
        // Sync PageFlip state back to our React UI
        pageFlip.on('flip', (e) => {
            const newPage = e.data + 1;
            setCurrentPageNumber(newPage);
            window.pdfCurrentPage = newPage;
            window.dispatchEvent(new CustomEvent('pdf-page-change', { detail: newPage }));
        });
        
        // Turn to starting page if resuming
        if (currentPageNumber > 1) {
            pageFlip.turnToPage(currentPageNumber - 1);
        }
        window.pageFlipMode = true;
        window.pdfCurrentPage = currentPageNumber;
        window.dispatchEvent(new CustomEvent('pdf-page-change', { detail: currentPageNumber }));
        
        return () => {
            // First, cleanly unmount React from the detached slices
            reactRootsRef.current.forEach(root => root.unmount());
            reactRootsRef.current = [];
            
            const instanceToDestroy = pageFlipInstanceRef.current;
            const containerToClear = flipBookRootRef.current;
            pageFlipInstanceRef.current = null;
            
            if (instanceToDestroy) {
                instanceToDestroy.destroy();
            }
            if (containerToClear) {
                containerToClear.innerHTML = '';
            }
            window.pageFlipMode = false;
        };
        
    }, [viewMode, pdfDoc, numPages, zoom, isAutoFit]); // Re-initialize if view parameters aggressively change

    // Keyboard Navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.target.tagName.toLowerCase() === 'input') return; // Don't flip when typing page numbers
            if (e.key === 'ArrowRight') {
                handleNext();
            } else if (e.key === 'ArrowLeft') {
                handlePrev();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    });

    const fileName = "Faculty-Recruitment-handbook.pdf";

    return (
        <div className="relative flex flex-col min-h-screen">
            {/* Top Navigation Bar */}
            <header className="flex items-center justify-between h-14 px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 z-50 shrink-0">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity cursor-pointer">
                        <span className="material-symbols-outlined text-3xl font-bold">arrow_back</span>
                        <h1 className="text-slate-900 dark:text-white text-lg font-bold tracking-tight hidden lg:block">AI Reader</h1>
                    </button>

                    <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                        <span className="material-symbols-outlined text-sm">description</span>
                        <span className="font-medium truncate max-w-[200px]">{fileName}</span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg px-3 py-1.5 items-center gap-2 md:flex">
                        <span className="material-symbols-outlined text-slate-500 text-lg">search</span>
                        <input className="bg-transparent border-none focus:ring-0 text-sm w-48 placeholder-slate-400" placeholder="Search in document..." type="text"/>
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden relative">
                {/* Sidebar Removed */}

                {/* Main Reading Area */}
                <main ref={mainAreaRef} className="flex-1 bg-background-light dark:bg-background-dark overflow-y-auto p-8 relative flex flex-col items-center">
                    {/* Tooltip Rendered at Root of the relative container to handle coordinates correctly */}
                    {tooltipData && (
                        <Tooltip 
                            x={tooltipData.x}
                            y={tooltipData.y}
                            bottom={tooltipData.bottom}
                            term={tooltipData.term}
                            definition={tooltipData.definition}
                            example={tooltipData.example}
                        />
                    )}

                    {/* High Performance Virtualized PDF Container */}
                    <div 
                        className="w-full flex justify-center relative select-text"
                        style={{ paddingBottom: '128px', paddingTop: '32px' }}
                    >
                        {pdfDoc ? (
                            viewMode === 'vertical' ? (
                                <div className={`flex flex-col gap-8 w-full ${isAutoFit ? 'px-4 md:px-12' : 'max-w-[1400px] mx-auto'}`}>
                                    {Array.from({ length: numPages }, (_, i) => (
                                        <div key={`vert-page-${i + 1}`} id={`page-${i + 1}`} className="flex justify-center transition-all duration-300 w-full max-w-full">
                                            <PdfPage pdfDoc={pdfDoc} pageNumber={i + 1} scale={zoom} isAutoFit={isAutoFit} keywords={keywords} setTooltipData={setTooltipData} />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="w-full h-full flex justify-center items-center">
                                    <div 
                                        key={`pageflip-${isAutoFit}-${zoom}`}
                                        ref={flipBookRootRef} 
                                        id="flip-book-root" 
                                        className="relative mx-auto drop-shadow-2xl"
                                        style={{ width: isAutoFit ? '100%' : 'auto', maxWidth: isAutoFit ? '1800px': 'none' }}
                                    >
                                        {/* HTML5 Page-Flip dynamically injects pages here */}
                                    </div>
                                </div>
                            )
                        ) : (
                            <div className="w-full max-w-4xl bg-white dark:bg-slate-900 shadow-xl rounded-sm p-12 lg:p-24 min-h-[800px] flex items-center justify-center text-slate-400 mx-auto mt-8">
                                {loading ? "Loading PDF Document..." : "No Document Loaded"}
                            </div>
                        )}
                    </div>

                    {/* Floating Reader Controls */}
                    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 z-40">
                        <div className="flex items-center gap-1 border-r border-slate-200 dark:border-slate-700 pr-2">
                            <button onClick={() => { setZoom(z => Math.max(z - 0.2, 0.5)); setIsAutoFit(false); }} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 cursor-pointer">
                                <span className="material-symbols-outlined">remove_circle</span>
                            </button>
                            <span className="text-sm font-bold w-12 text-center">{isAutoFit ? 'Auto' : `${Math.round(zoom * 100 / 1.5)}%`}</span>
                            <button onClick={() => { setZoom(z => Math.min(z + 0.2, 3)); setIsAutoFit(false); }} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 cursor-pointer">
                                <span className="material-symbols-outlined">add_circle</span>
                            </button>
                        </div>
                        <div className="flex items-center gap-3 px-4 border-l border-slate-200 dark:border-slate-700">
                            <button 
                                onClick={handlePrev} 
                                disabled={currentPageNumber <= 1}
                                className="p-1.5 hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-transparent dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 cursor-pointer"
                            >
                                <span className="material-symbols-outlined">chevron_left</span>
                            </button>
                            <div className="flex items-center justify-center text-sm font-medium w-[110px] text-slate-700 dark:text-slate-300">
                                <span className="mr-1">Page</span>
                                <input 
                                    type="text" 
                                    value={pageInput}
                                    onChange={(e) => setPageInput(e.target.value)}
                                    onBlur={handlePageSubmit}
                                    onKeyDown={handlePageSubmit}
                                    className="w-8 text-center bg-transparent border-b border-slate-300 dark:border-slate-600 focus:outline-none focus:border-primary px-0 font-bold -mb-px"
                                />
                                <span className="ml-1 text-slate-500 whitespace-nowrap">of {numPages}</span>
                            </div>
                            <button 
                                onClick={handleNext} 
                                disabled={currentPageNumber >= numPages}
                                className="p-1.5 hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-transparent dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 cursor-pointer"
                            >
                                <span className="material-symbols-outlined">chevron_right</span>
                            </button>
                        </div>
                        <div className="pl-2 border-l border-slate-200 dark:border-slate-700 flex items-center gap-1">
                            <button onClick={() => setViewMode(v => v === 'vertical' ? 'book' : 'vertical')} title={`Switch to ${viewMode === 'vertical' ? 'Book' : 'Vertical'} Mode`} className="p-1.5 rounded-lg cursor-pointer transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400">
                                <span className="material-symbols-outlined">{viewMode === 'vertical' ? 'menu_book' : 'view_stream'}</span>
                            </button>
                            <button onClick={() => setIsAutoFit(!isAutoFit)} title="Auto Fit Width" className={`p-1.5 rounded-lg cursor-pointer transition-colors ${isAutoFit ? 'bg-primary/10 text-primary' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                                <span className="material-symbols-outlined">width_normal</span>
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

// -------------------------------------------------------------
// Component: App Root
// -------------------------------------------------------------
const App = () => {
    const [currentPage, setCurrentPage] = useState('landing'); // 'landing' or 'reader'

    const handleStart = () => {
        setCurrentPage('reader');
    };

    return (
        <div className="w-full h-full min-h-screen text-slate-900 dark:text-slate-100 selection:bg-primary/30 selection:text-primary">
            {currentPage === 'landing' ? (
                <LandingPage onUpload={handleStart} />
            ) : (
                <PdfReader onBack={() => setCurrentPage('landing')} />
            )}
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

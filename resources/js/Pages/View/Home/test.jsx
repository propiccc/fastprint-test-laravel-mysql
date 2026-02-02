{/* MAIN CARD */}
<motion.div initial={{ opacity: 0, scale: 0.95 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.9, ease: "easeOut" }} className="relative" >
    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-4xl mx-auto relative overflow-hidden transition-all duration-500">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30 -z-0"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-100 rounded-full blur-3xl opacity-30 -z-0"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }} className="relative flex-shrink-0" >
                <div className="w-36 h-48 bg-reka-primary rounded-[3rem] p-1.5 border-reka-primary shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                    <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                        {loadedImages[active.id] === false ? ( <div className="w-full h-full flex items-center justify-center bg-reka-primary text-5xl text-gray-500"> {active.name.charAt(0)} </div> ) :
                        ( <img src={active.image} alt={active.name} className="w-full h-full object-cover" loading="lazy" onError={(e) => { e.target.style.display = "none"; e.target.parentElement.innerHTML =
                        <div class="w-full h-full flex items-center justify-center bg-gray-100 text-5xl text-gray-500">${active.name.charAt(0)}</div>; }} /> )}
                        </div> </div>
                        <div className="absolute -top-8 -left-8 w-32 h-32 border-4 border-blue-300 rounded-full opacity-50 -z-10"></div>
                        </motion.div> {/* CONTENT */}
                        <motion.div initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }} className="flex-1 space-y-4" >
                            {/* Rating stars */}
                            <div className="flex gap-1 justify-center md:justify-start"> {[...Array(active.rating)].map((_, i) => ( <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" /> ))} </div>
                             {/* Review text */}
                             <blockquote className="text-gray-700 text-lg md:text-xl leading-relaxed text-center md:text-left italic"> "{active.review}" </blockquote>
                             {/* Name & role */}
                             <div className="pt-4 border-t border-gray-200 text-center md:text-left">
                                <h4 className="font-bold text-xl text-reka-primary-light"> {active.name} </h4>
                                <p className="text-gray-500 text-sm">{active.role}</p> </div>
                                </motion.div>


                            </div> </div>

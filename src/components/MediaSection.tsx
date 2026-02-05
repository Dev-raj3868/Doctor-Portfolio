 import { Play, Newspaper, ExternalLink } from "lucide-react";
 
 const videos = [
   { title: "Asthma Inhalers - Which One is Right for You?", url: "https://youtu.be/ozgqHMcayms?si=asjnOB7A3usqUbIH", source: "YouTube" },
   { title: "Pulmonology Insights", url: "https://youtu.be/2KykdqKRbJI?si=y4MYIdB59T5eT3Hu", source: "YouTube" },
   { title: "Respiratory Health Tips", url: "https://youtu.be/KKZUiKlXrsY?si=B_OGQswOxum5lq9a", source: "YouTube" },
   { title: "COPD Awareness", url: "https://youtu.be/Cv32iByLVxg?si=_ui95HBkXW6VhCz3", source: "YouTube" },
   { title: "Sleep & Health Discussion", url: "https://youtu.be/914XwgmTv1I?si=UjWFNqVTR9L3PVaj", source: "YouTube" },
   { title: "NBT Life Interview", url: "https://www.youtube.com/watch?v=FfweiLvrsf8", source: "NBT Life" },
   { title: "Vijay Karnataka Episode", url: "https://youtu.be/DejjveW4Cw0", source: "Vijay Karnataka" },
   { title: "Facebook Video Feature", url: "https://www.facebook.com/share/v/175qN5nfuK/", source: "Facebook" },
 ];
 
 const newsArticles = [
   { title: "Bengaluru: 40% Cheat on Treatment in Asthma Capital", url: "https://www.newindianexpress.com/cities/bengaluru/2017/May/02/bengaluru-40-percent-cheat-on-treatment-in-this-asthma-capital-1599919.html", source: "New Indian Express" },
   { title: "Health Hazards of Broken Sleep and How to Improve", url: "https://www.onlymyhealth.com/health-hazards-of-broken-sleep-and-how-to-improve-12977841027", source: "OnlyMyHealth" },
   { title: "Important Humidifier Drawbacks You Need to Know", url: "https://www.onlymyhealth.com/important-humidifier-drawbacks-you-need-to-know-12977842037", source: "OnlyMyHealth" },
   { title: "Can Onion, Garlic, Ginger Clear Respiratory Airways?", url: "https://medicaldialogues.in/fact-check/fact-check-can-onion-garlic-ginger-and-lemon-clear-the-respiratory-airways-157977", source: "Medical Dialogues" },
   { title: "Poor Sleep Can Affect Cholesterol Levels", url: "https://www.happiesthealth.com/articles/sleep/poor-sleep-can-affect-cholesterol-levels", source: "Happiest Health" },
   { title: "H1N1 Cases in Karnataka 7 Times Last Year's Tally", url: "https://www.deccanherald.com/india/karnataka/h1n1-cases-in-karnataka-7-times-last-years-tally-3169945", source: "Deccan Herald" },
   { title: "Japanese Entrepreneur's 30-Minutes Sleep Routine", url: "https://www.happiesthealth.com/articles/sleep/japanese-entrepreneurs-30-minutes-sleep-routine", source: "Happiest Health" },
   { title: "How to Manage Sleep During Festivals", url: "https://www.happiesthealth.com/articles/sleep/how-to-manage-sleep-during-festivals", source: "Happiest Health" },
   { title: "Breath Article (Kannada)", url: "https://vishwavani.news/state/breath-2/", source: "Vishwavani" },
   { title: "Expert Insights on Pulmonology", url: "https://www.pharmabiz.com/NewsDetails.aspx?aid=177694&sid=1", source: "PharmaBiz" },
   { title: "COVID-19 Resurgence - Expert Discussion", url: "https://www.indiatimes.com/trending/covid-19-resurgence-in-india-maharashtra-andhra-pradesh-ramp-up-surveillance-experts-discuss-if-waning-immunity-is-a-concern-659533.html", source: "India Times" },
   { title: "Asthma Symptoms and Sleep", url: "https://www.happiesthealth.com/articles/sleep/asthma-symptoms-and-sleep", source: "Happiest Health" },
   { title: "Are Inhalers Safe to Use?", url: "https://thesouthfirst.com/health/are-inhalers-safe-to-use-this-pulmonologist-answers-the-question/", source: "The South First" },
   { title: "Asthma Inhalers Guide (Kannada)", url: "https://kannada.timesxp.com/vijaykarnataka/health/asthma-inhalers-which-ones-right-for-you/videoshow/104757032.cms", source: "Times XP" },
 ];
 
 const MediaSection = () => {
   return (
     <section id="media" className="py-20 bg-muted/30">
       <div className="container mx-auto px-4">
         <div className="text-center mb-12">
           <span className="text-accent font-medium text-sm uppercase tracking-wider">In The Media</span>
           <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 mb-4">
             Media Appearances & Press Coverage
           </h2>
           <p className="text-muted-foreground max-w-2xl mx-auto">
             Dr. Majeed Pasha's expert insights featured across leading publications and media platforms
           </p>
         </div>
 
         {/* Video Section */}
         <div className="mb-16">
           <div className="flex items-center gap-2 mb-6">
             <Play className="w-6 h-6 text-primary" />
             <h3 className="text-2xl font-semibold text-foreground">Video Appearances</h3>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {videos.map((video, index) => (
               <a
                 key={index}
                 href={video.url}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="group bg-card border border-border rounded-xl p-4 hover:shadow-lg hover:border-primary/30 transition-all duration-300"
               >
                 <div className="flex items-start gap-3">
                   <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                     <Play className="w-5 h-5 text-primary" />
                   </div>
                   <div className="flex-1 min-w-0">
                     <h4 className="font-medium text-foreground text-sm line-clamp-2 group-hover:text-primary transition-colors">
                       {video.title}
                     </h4>
                     <p className="text-xs text-muted-foreground mt-1">{video.source}</p>
                   </div>
                   <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                 </div>
               </a>
             ))}
           </div>
         </div>
 
         {/* News Articles Section */}
         <div>
           <div className="flex items-center gap-2 mb-6">
             <Newspaper className="w-6 h-6 text-primary" />
             <h3 className="text-2xl font-semibold text-foreground">News & Articles</h3>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {newsArticles.map((article, index) => (
               <a
                 key={index}
                 href={article.url}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="group bg-card border border-border rounded-xl p-4 hover:shadow-lg hover:border-primary/30 transition-all duration-300"
               >
                 <div className="flex items-start gap-3">
                   <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                     <Newspaper className="w-4 h-4 text-accent" />
                   </div>
                   <div className="flex-1 min-w-0">
                     <h4 className="font-medium text-foreground text-sm line-clamp-2 group-hover:text-primary transition-colors">
                       {article.title}
                     </h4>
                     <p className="text-xs text-muted-foreground mt-1">{article.source}</p>
                   </div>
                   <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                 </div>
               </a>
             ))}
           </div>
         </div>
       </div>
     </section>
   );
 };
 
 export default MediaSection;
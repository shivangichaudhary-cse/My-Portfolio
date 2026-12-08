/* ------------------------------------------------------------------
   SITE DATA: edit this file when you add work.
   Each interest lists the items that count towards it:
     p = projects, c = certificates, r = research, v = volunteering,
     g = games, w = client work, o = own designs
   The popup counts and the "Total" badge are calculated from these lists.
------------------------------------------------------------------- */
window.SITE_DATA={interests:(function(){
  const CH='Chess puzzle',GO='Go 3×3',TTMS='Travel & Tourism Management System',GA='Golden Arcs',SLP='Single Layer Perceptron';
  const D={'CS':{p:[TTMS,GA,SLP],c:['Getting Started with Cybersecurity (IBM)'],g:[CH,GO,'Sudoku (rule checking)']},
    'SWE':{p:[TTMS,GA],g:[CH,GO,'Sudoku','UNO: last two cards']},
    'AI/ML':{p:[SLP],g:['Chess puzzle (look-ahead opponent)','Go 3×3 (heuristic AI opponent)']},
    'DSA':{p:[TTMS+' (custom menu stack)'],g:['Chess puzzle (move generation, mate search)','Go 3×3 (stack-based group search)']},
    'Data Science':{p:[TTMS+' (Pandas, Matplotlib)',SLP+' (confusion matrix)']},
    'Research':{},
    'Creative Design':{c:['Graphic Design Essentials','Canva Essentials',"Meet Canva's Visual Suite"],w:['Official logo for Shivangi Crockery'],o:['My character (5 poses)','My logo']},
    'Marketing & Business':{w:['Official logo for Shivangi Crockery']}};
  return D;
})()};

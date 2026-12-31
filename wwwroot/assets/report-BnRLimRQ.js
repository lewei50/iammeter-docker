const n=new Intl.NumberFormat("en-US",{useGrouping:!1,minimumFractionDigits:2,maximumFractionDigits:2});function m(i){const t=n.format(i);return t==="-0.00"?"0.00":t}export{m as f};

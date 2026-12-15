"use strict";

//TODO: Add the teams record to each weeks summary so you can go back later
//       and see how their records changed over the year. Also add a plot 
//       visually showing this.
//TODO: fix bar chart label below X axis

// Create an array of teamNames  (see scores.js)
// Create map with team and array each weeks opponent:  key fat, array ice, roll, etc...
// Create map with team and each weeks score (name based on the same name as in the map (eg roll))

var cdzScores = [  93.70, 114.20, 147.15, 111.40, 170.05, 115.50, 101.05, 114.65, 133.50, 145.45,  87.05,  74.30, 105.20, 131.30 ];  // CeeDeez Nutz (Harrision) 
var pdbScores = [ 158.40, 137.30, 116.70, 114.95, 113.40, 105.45, 125.20, 134.05, 128.50, 131.00, 132.20, 111.40, 105.05, 130.35 ];  // Please Don't be a Burden (Ross) Jonah
var cocScores = [ 157.30, 109.35, 144.20, 136.60, 147.85,  77.35, 123.00, 100.70, 124.55, 123.05, 113.30,  90.20, 112.30, 117.40 ];  // Coco Browns (Andy)
var sodScores = [ 127.55,  86.90, 101.75, 100.45, 148.85, 110.10, 128.80, 149.00, 125.00, 137.55,  94.20, 104.10, 119.50, 109.40 ];  // Face Sitting SoDiggs (Reek) / Expect Unexpect
var pymScores = [ 147.55, 146.95, 147.75, 119.90, 137.45, 103.80, 147.10, 148.35, 104.30, 151.05, 141.35, 155.35, 136.30, 163.75 ];  // You got a Purdy Gibbs (Matt) 

var iceScores = [ 178.85, 118.75, 111.80, 125.25, 114.70, 137.30, 106.25, 114.65, 130.85, 159.65, 158.85, 197.25, 111.15, 107.10 ];  // Iceotopes (John) / Its even harder, Justin
var porScores = [ 123.80, 120.50, 138.10, 148.95, 109.15,  95.65, 126.35, 148.35, 154.30, 132.20, 155.10, 180.90,  93.55, 160.45 ];  // Pork  / I blame devin (Noah)
var nixScores = [  78.00, 111.75, 117.10,  88.70, 110.50,  83.00, 137.50,  90.80, 127.75, 159.35, 120.60,  85.75, 112.70, 115.65 ];  // Nix UR Hopes (Steve M)
var bydScores = [  84.45, 127.45, 122.00, 181.25, 172.15, 106.50, 107.75, 134.65, 122.80,  92.75,  88.95, 157.65, 114.95, 123.00 ];  // Bring out your dead (Daniel) / 
var fatScores = [ 156.70, 131.20, 127.75, 129.60, 156.10, 151.95, 132.45, 109.25, 121.75, 120.30, 105.15, 179.65, 108.90, 135.00 ];  // Phat Bastards (Steve C) / False Hope


// 0 - not in playoffs yet
// 1 - clinched playoff spot
// 2 - clinched division
// 3 - clinched first round bye
// 4 - eliminated from playoffs

var cdzPlayoffs = 1;  // CeeDeez Nutz (Harrision)
var pdbPlayoffs = 4;  // Please Don't be a Burden (Ross)
var cocPlayoffs = 4;  // Coco Browns (Andy)
var sodPlayoffs = 1;  // Steve-on Diggs (Reek)
var pymPlayoffs = 2;  // You Got a Purdy Mouth (Matt)

var icePlayoffs = 1;  // Iceotopes (John)
var porPlayoffs = 2;  // I Blame Devin / Porkchops (Noah)
var fatPlayoffs = 1;  // Phat Bastards (Steve C)
var bydPlayoffs = 1;  // Bring Out Your Dead (Daniel)
var nixPlayoffs = 1;  // Nix UR Hopes (Steve M)

// Weekly blah blah blah text...

var week0_txt = "Welcome to the 2026 Phantom League.";

var week1_txt = "And we're off on another exciting season of the PFL league. Was a pretty high scoring week, " +
                "well at least for most of us. Perhaps the most surprising good score was for the Phat " +
                "Bastards, fresh off that stellar 'F' draft grade. But don't despair about that, as according " +
                "to Yahoo, the Phat are now predicted to go winless the rest of the way, having got their one " +
                "win, ending the hopes of the Nix for a perfect season, of a predicted 1-13 season under " +
                "their belt.<br><br>Noahs use of a designiated drafter has them blaming Devin and going back to the drawing board " +
                "as they failed to melt the ice leading to a comfortable Topes win. Also, apparently there's " +
                "a shortage of dead people and seedy nuts as the two played to the weeks lowest two scores, " +
                "which allowed the Ceedeez to crack their way past the Dead.<br><br>Seems like a Burden was " +
                "dropped on the Diggies (is steve-on diggs something like press-on nails, pretty on the " +
                "outside, but prone to break?).The last matchup brought us big-boy fantasy ball, with " +
                "the highest scoring game of the week, but with Coco showing his opponent that you need more "  +
                "than just a pretty mouth!<br><br>";

var week2_txt = "In Italy. Five teams won, five teams lost. Yada Yada.<br><br>";

var week3_txt = "In Italy. Five teams won, five teams lost.<br><br>";

var week4_txt = "In Italy. Five teams won, five teams lost.<br><br>";

var week5_txt = "In Italy. Five teams won, five teams lost.<br><br>";
	    
var week6_txt = "In Maryland. Come on gang, It's just too easy is running away with it!<br><br>";

var week7_txt = "Well it took the high score of the week (that and the Fats two TEs thinking National Tight End Day meant" +
                "they had the day off) to do it but down goes Frazier (aka Bastards)! " +
                "That narrows down the standings a bit as the top 3 teams all went down!<br><br> ";

var week8_txt = "Things are tightening up! Steve's worst nightmare (the Phat) apparently doesn't seem to be scaring them anymore " +
                "(wasn't that in Monsters Inc somewhere?) as they took down the deck hands easily. That would allow the Nutz to " +
                "move into a tie for first if their kicker can get a single point in the last 2.5 quarters monday night! Oops, no " +
                "such outcome as they ended up tied with the Even Harder leaving them in 2nd, atop their division.<br><br>" +
                "Blame Devin nixxed their opponent and Gibbs You shredded the Coconuts to move within a game of first place. And " +
                "then there's the Its a hard Burden matchup of that wasn't that hard as the Hard's opponent wasn't any kind " +
                "of burden at all.<br><br>";

var week9_txt = "The phat king is dead. Long live the seedy King. In the battle of the top two records it was nuts to think the fat " +
                "wasn't just melting down and circling the drain! The Gibbs did Gibbs themselves up, scoring 30 points under their " +
                "projection and we'll give Devin credit for icing their foe.<br><br>But we can blame Devin for being a burden to " +
                "opponent even though they asked nicely, moving the red hot blamers into a virtual tie with the drainers. The worst should " +
                "now be having nightmares about milk chocolate as the lost a close one. Lastly, apparently it is just this hard " +
                "as their hopes were nixxed!<br><br>So it's all a close jumble now. All ten teams are in the playoff hunt, and there's " +
                "five teams within a game of the new first place CeeDee Nutz and five teams within a game of last. Wow! And the previously " +
                "lordy Phat are left wondering if a 6-8 record will make the playoffs.<br><br>"

var week10_txt = "With only one matchup undecided Monday night the nations eyes turned to the epic matchup between the Coco Nots " +
                 "and the Unglorious Bastards who have been circling the drain for 4 weeks now. The Cocos trailed by 16 points " +
                 "but had one of the finest NFL running backs ever in the mighty D Henry against the 0-8 winless LA Chargers. " +
                 "Outcome not in doubt right? Yep, no problem, 10 yds rushing, 10 yds receiving and two TDs later the Coco " +
                 "completely flush the Fat down the drain.<br><br>In other news, " +
                 "three out of the four 3-6 teams won (limited by the fact two of the 3-6 teams played each other) and all the top " +
                 "teams lost, closing up the standings even further! Could be a craxy finish! <br><br>";

var week11_txt = "Strangely, for the second week in a row by the time MNF rolled around the only matchup still to be decided once " +
                 "again involved the Bastards. Not that they weren't continuing to circle the drain but watching to see how far " +
                 "into Mondays game would it take for the Nix to end the Batards hope.  Last week the Bastards lasted till the " +
                 "fourth quarter.  This week the pain and suffering settled in early in the second quarter allowing the Fat to " +
                 "head to bed early.   Quick Note: the bastards now have the longest winning streak of the year and tied for the " +
                 "for longest losing streak of the year (which they'll beat next week to concoct a perfect 6 win, 6 loss streak!).<br><br>" +
                 "As for the rest of the Yahoos, Blame Devin and Justin QB both won (over Coco and Dead respectively) to pass the " +
                 "fat into first and second place in the Sofa Squad div.  In the Brew Crew div, the Nutz's penchant for low scoring finally " +
                 "seems to be catching up to them, losing their seciond game in a row (to the Burdens this week) to drop out first, " +
                 "allowing the Gibbons to move into first after they trounced the Facers.<br><br>";

var week12_txt = "Five scores over 150 this week and 4 undex 105. Two of the scores over 150 lost. Two of the scores under 105 won! And don't " +
                 "you just hate it when you have your best score (by 23 pts) of the year and still lose by 18 pts because your opponent decides " +
                 "to set the league season high (by 16 pts)? But given how the seasons been going since week 7 for the Bastards is anyone " +
                 "surprised, as they lose (for the 6th straight week) to the Justin Case He Gets a Philly WR.<br><br>" +
                 "Then there's the league leading Gibbsters who showed even Jonah couldn't save their opponent (apparently some " +
                 "teams do win when they have a good score!) But it seems John can save people (except of course bastards) as they smashed the " +
                 "hopes of the Nixxers (coming off their heady victory over the Bastards last week).<br><br>Going into MNF, the Zombies seemed " +
                 "to be raising the dead but along came Devin (can't blame him for this) with the mighty Chubba Irving to eat the their brains. " +
                 "The bastards feel your pain!<br><br>And finally do we really need to bring up the Coco - Nutz match, which set a new league " +
                 "season low score? Ugh! Someone won that match despite barely scoring half of the Bastards losing total.<br><br>" +
                 "Gosh, does it seem like the PFl editor might be a little bitter and cynical this week? Note that the Bastards are still pretty " +
                 "much a lock to make the playoffs even if they extend that losing streak to 8 games (which seems likely since they're playing "  +
                 "the two best teams the next two last weeks)! So, Hah!<br><br>";

var week13_txt = "At last, the long dark night was over. For six weeks the sun and stars seemed lost and gone, maybe " +
                 "never to return. The souls of many a seeker withered under the omnipresent gloom and despair, a " +
                 "gray that had pressed down on the league for longer than anyone sober could remember. The old ones had " +
                 "a word for the dark sky, the Curse, and for the long season it had been a thing you just lived beneath, like weather,  " +
                 "like grief. But at first slowly and surely, but in the end very quickly, the shadows fell, the light of " +
                 "the sun rose to shine on a victory over the opressive forces embattling the Bastard tribe. " +
                 "But alas, though beyond welcome, could it only be a false morning? (Editors note: this is called  " +
                 "foreshadowing) There are gibbonous clouds on the horizon and no lambs to sacrifice to help ward " +
                 "off the return of the night.<br><br>Meanwhile back in fantasy land:<br><br>" +
                 "It's a strange mixed up PFL world we live in. Last week the Fat lost despite posting their highest score of the year after " +
                 "their opponent scores the league high for the year.  This week the Fat post their 2nd lowest score of the year but somehow " +
                 "emerge victorious (breaking a six week losing streak) after this weeks opponent will be blaming Devin after they posted their " +
                 "lowest score of the year. Go figure. Bad karma maybe? And then there's the Davontas, who apparently got their hopes up too " +
                 "early only to get nixxed, scoring 86 points less than last week. Ain't timimg a bitch says the Fat!<br><br>" +
                 "In what was probably the lowest scoring week of the year only one " +
                 "team broke 120 points - and that would be our league leading Gibbsters never gibbing up and crushing the Nutz by the largest " +
                 "margin of the week, locking up their division. Sadly no one could save Jonah as the dead rose up and feasted on their carcus, " +
                 "making Jonah the first team to be eliminated. And while Jonah can't save  anybody, apparently John can (what powerful voodoo " +
                 "be this?) browning their coco to win their 2nd in a row to firmly move into the playoff picture.<br><br>So, with one week " +
                 "left to go we've got the Brew Crew division wrapped up, three teams still fighting for the Sofa Squad division crowd, five " +
                 "teams playoff bound, one team eliminated and 4 teams fighting for the 3 remaining playoff spots. A busy last week!<br><br>";

var week14_txt = "Ah, the regular season comes to a close. Congrats to the Gibbers and Devinites on winning their division.  Condolences to " +
                 "Jonah Saves and the Coconuts on missing the playoffs.  And thank goodness for Unexpected Hope, as both of them are probably " +
                 "just happy to make the playoffs.  For the other four of us it's just hoping we have better luck in the post-season than " +
                 "we did during the regular season, especially the Phlat BassTurds who had the worst record in the league over " +
                 "the last eight weeks.<br><br>";

var week15_txt = "";


import React, { useMemo, useState } from "react";
import {
  SafeAreaView, ScrollView, View, Text, TouchableOpacity,
  StyleSheet, StatusBar, TextInput
} from "react-native";
import Svg, { Path } from "react-native-svg";

const VIOLET = "#704BFF";
const NAVY = "#17152D";
const MUTED = "#85839A";
const BG = "#F7F6FC";
const subjects = [
  { name: "Mathematics", short: "MTH", color: "#EDE8FF", icon: "∑", topics: ["Number bases", "Algebraic expressions", "Linear equations", "Geometry"] },
  { name: "English Language", short: "ENG", color: "#E6F2FF", icon: "Aa", topics: ["Parts of speech", "Comprehension", "Essay writing", "Summary"] },
  { name: "Biology", short: "BIO", color: "#E6F8EF", icon: "♧", topics: ["The cell", "Nutrition", "Ecology", "Reproduction"] },
  { name: "Chemistry", short: "CHM", color: "#FFF1E5", icon: "⚗", topics: ["Matter", "Atomic structure", "Chemical bonding", "Acids and bases"] },
  { name: "Physics", short: "PHY", color: "#FDEAF1", icon: "ϟ", topics: ["Motion", "Forces", "Energy", "Waves"] },
  { name: "Economics", short: "ECO", color: "#E8F6F8", icon: "₦", topics: ["Basic concepts", "Demand and supply", "Production", "Market structures"] }
];
const questions = [
  { q: "Which of these is a prime number?", options: ["21", "27", "29", "33"], answer: 2, explain: "29 has exactly two factors: 1 and 29." },
  { q: "Solve: 3x + 5 = 20", options: ["x = 3", "x = 5", "x = 7", "x = 15"], answer: 1, explain: "Subtract 5 from both sides: 3x = 15. Divide by 3: x = 5." },
  { q: "What is the value of 4²?", options: ["8", "12", "16", "24"], answer: 2, explain: "4² means 4 × 4, which equals 16." }
];

function Fingerprint({ size = 34, color = "#FFFFFF" }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Path d="M24 5.5c-10.2 0-18.5 7.8-18.5 17.5 0 5.4 1.3 10.4 3.6 15" stroke={color} strokeWidth="2.6" strokeLinecap="round"/>
      <Path d="M24 11c-7.2 0-13 5.4-13 12 0 7.4 1.6 13.4 4.4 18" stroke={color} strokeWidth="2.6" strokeLinecap="round"/>
      <Path d="M24 16.5c-4.2 0-7.5 3-7.5 6.8 0 8.1 1.5 13.8 4.2 18.2" stroke={color} strokeWidth="2.6" strokeLinecap="round"/>
      <Path d="M24 5.5c10.2 0 18.5 7.8 18.5 17.5 0 7.5-1.4 13.7-4.1 19" stroke={color} strokeWidth="2.6" strokeLinecap="round"/>
      <Path d="M24 11c7.2 0 13 5.4 13 12 0 6.4-1.2 11.6-3.6 16.4" stroke={color} strokeWidth="2.6" strokeLinecap="round"/>
      <Path d="M24 16.5c4.2 0 7.5 3 7.5 6.8 0 5.3-.8 9.6-2.7 13.7" stroke={color} strokeWidth="2.6" strokeLinecap="round"/>
      <Path d="M24 22v5.5c0 4.3.4 7.8 1.3 11" stroke={color} strokeWidth="2.6" strokeLinecap="round"/>
    </Svg>
  );
}

function Brand({ dark = false }) {
  return <View style={s.brand}><View style={s.brandMark}><Fingerprint size={25} color="#fff" /></View><Text style={[s.brandName, dark && { color: NAVY }]}>scholix</Text></View>;
}
function Pill({ children, active, onPress }) {
  return <TouchableOpacity onPress={onPress} style={[s.pill, active && s.pillActive]}><Text style={[s.pillText, active && s.pillTextActive]}>{children}</Text></TouchableOpacity>;
}
function SectionTitle({ title, action, onPress }) {
  return <View style={s.sectionHead}><Text style={s.sectionTitle}>{title}</Text>{action ? <TouchableOpacity onPress={onPress}><Text style={s.action}>{action}</Text></TouchableOpacity> : null}</View>;
}

export default function App() {
  const [tab, setTab] = useState("Home");
  const [level, setLevel] = useState("SS2");
  const [screen, setScreen] = useState("main");
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
  const [selectedTopic, setSelectedTopic] = useState(subjects[0].topics[0]);
  const [qIndex, setQIndex] = useState(0);
  const [chosen, setChosen] = useState({});
  const [finished, setFinished] = useState(false);
  const [search, setSearch] = useState("");
  const [exam, setExam] = useState("JAMB");

  const score = useMemo(() => questions.reduce((n, q, i) => n + (chosen[i] === q.answer ? 1 : 0), 0), [chosen]);
  const filteredSubjects = subjects.filter(x => x.name.toLowerCase().includes(search.toLowerCase()));

  function openSubject(item) { setSelectedSubject(item); setScreen("subject"); }
  function startMock() { setChosen({}); setQIndex(0); setFinished(false); setScreen("mock"); }
  function chooseAnswer(i) { setChosen(prev => ({ ...prev, [qIndex]: i })); }
  function nextQuestion() { if (qIndex < questions.length - 1) setQIndex(qIndex + 1); else setFinished(true); }

  const nav = [
    { name: "Home", icon: "home-variant-outline" },
    { name: "Learn", icon: "book-open-page-variant-outline" },
    { name: "Mock", icon: "clipboard-text-outline" },
    { name: "Progress", icon: "chart-box-outline" },
    { name: "Profile", icon: "account-circle-outline" }
  ];

  function goTab(name) { setScreen("main"); setTab(name); }

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={BG} />
      {screen === "mock" ? (
        <View style={s.page}>
          <View style={s.topLine}><TouchableOpacity onPress={() => setScreen("main")}><Text style={s.back}>‹ Back</Text></TouchableOpacity><Text style={s.eyebrow}>PRACTICE MOCK</Text><Text style={s.counter}>{finished ? "Done" : `${qIndex + 1}/${questions.length}`}</Text></View>
          {finished ? <View style={s.resultWrap}><View style={s.resultIcon}><Text style={{fontSize:32}}>✦</Text></View><Text style={s.resultTitle}>Mock completed</Text><Text style={s.resultScore}>{score} / {questions.length}</Text><Text style={s.bodyMuted}>You got {Math.round(score / questions.length * 100)}% correct. Review the explanations below to strengthen your understanding.</Text>{questions.map((q,i)=><View style={s.explainCard} key={i}><Text style={s.cardTitle}>{i+1}. {q.q}</Text><Text style={s.bodyMuted}>Correct answer: {q.options[q.answer]}</Text><Text style={s.explain}>{q.explain}</Text></View>)}<TouchableOpacity style={s.primaryBtn} onPress={() => setScreen("main")}><Text style={s.primaryText}>Back to Scholix</Text></TouchableOpacity></View> : <View style={s.questionWrap}><View style={s.progressTrack}><View style={[s.progressFill,{width:`${(qIndex+1)/questions.length*100}%`}]} /></View><Text style={s.questionLabel}>QUESTION {qIndex + 1}</Text><Text style={s.question}>{questions[qIndex].q}</Text>{questions[qIndex].options.map((option,i)=><TouchableOpacity key={i} onPress={() => chooseAnswer(i)} style={[s.option,chosen[qIndex] === i && s.optionSelected]}><View style={[s.optionLetter,chosen[qIndex] === i && s.optionLetterSelected]}><Text style={[s.optionLetterText,chosen[qIndex] === i && {color:"#fff"}]}>{String.fromCharCode(65+i)}</Text></View><Text style={[s.optionText,chosen[qIndex] === i && {color:VIOLET,fontWeight:"700"}]}>{option}</Text></TouchableOpacity>)}<TouchableOpacity disabled={chosen[qIndex] === undefined} style={[s.primaryBtn,chosen[qIndex] === undefined && {opacity:.4}]} onPress={nextQuestion}><Text style={s.primaryText}>{qIndex === questions.length - 1 ? "Finish mock" : "Next question"}</Text></TouchableOpacity></View>}
        </View>
      ) : screen === "subject" ? (
        <ScrollView style={s.page} contentContainerStyle={{paddingBottom:36}}>
          <View style={s.topLine}><TouchableOpacity onPress={() => setScreen("main")}><Text style={s.back}>‹ Back</Text></TouchableOpacity><Text style={s.eyebrow}>YOUR LEARNING SPACE</Text><View style={{width:38}} /></View>
          <View style={[s.subjectHero,{backgroundColor:selectedSubject.color}]}><Text style={s.subjectGlyph}>{selectedSubject.icon}</Text><Text style={s.subjectHeroTitle}>{selectedSubject.name}</Text><Text style={s.subjectHeroSub}>{level} • {selectedSubject.topics.length} starter topics</Text></View>
          <Text style={s.sectionTitle}>Topics</Text>
          {selectedSubject.topics.map((topic,i)=><TouchableOpacity key={topic} onPress={() => {setSelectedTopic(topic);setScreen("lesson");}} style={s.topicRow}><View style={s.topicNumber}><Text style={s.topicNumberText}>{String(i+1).padStart(2,"0")}</Text></View><View style={{flex:1}}><Text style={s.cardTitle}>{topic}</Text><Text style={s.bodyMuted}>Lesson, examples and practice</Text></View><Text style={s.chevron}>›</Text></TouchableOpacity>)}
        </ScrollView>
      ) : screen === "lesson" ? (
        <ScrollView style={s.page} contentContainerStyle={{paddingBottom:40}}>
          <View style={s.topLine}><TouchableOpacity onPress={() => setScreen("subject")}><Text style={s.back}>‹ Topics</Text></TouchableOpacity><Text style={s.eyebrow}>{selectedSubject.short} • {level}</Text><View style={{width:38}} /></View>
          <Text style={s.lessonKicker}>LESSON 01</Text><Text style={s.lessonTitle}>{selectedTopic}</Text>
          <View style={s.lessonCard}><Text style={s.cardTitle}>What you will learn</Text><Text style={s.lessonText}>This lesson introduces the key ideas behind {selectedTopic.toLowerCase()}. Start by understanding the basic terms, then follow the worked example and try the practice questions.</Text></View>
          <View style={s.lessonCard}><Text style={s.cardTitle}>Study tip</Text><Text style={s.lessonText}>Write down each new definition in your own words. After studying, close your notes and explain the idea without looking.</Text></View>
          <View style={s.notice}><Text style={s.noticeTitle}>Content preview</Text><Text style={s.noticeText}>This is starter demonstration content. Full lessons will be added and checked against the relevant Nigerian curriculum before release.</Text></View>
          <TouchableOpacity style={s.primaryBtn} onPress={startMock}><Text style={s.primaryText}>Practise this topic</Text></TouchableOpacity>
        </ScrollView>
      ) : (
        <>
          <ScrollView style={s.page} contentContainerStyle={{paddingBottom:115}} showsVerticalScrollIndicator={false}>
            <View style={s.header}><Brand dark /><TouchableOpacity style={s.avatar} onPress={() => goTab("Profile")}><Text style={s.avatarText}>S</Text></TouchableOpacity></View>
            {tab === "Home" ? <>
              <Text style={s.greeting}>Build your future,</Text><Text style={s.greetingAccent}>one lesson at a time.</Text>
              <View style={s.hero}><View style={s.heroTop}><View style={s.heroTag}><View style={s.dot}/><Text style={s.heroTagText}>YOUR STUDY SPACE</Text></View><Fingerprint size={52} color="rgba(255,255,255,0.8)" /></View><Text style={s.heroTitle}>Ready to learn{ "\n" }something new?</Text><Text style={s.heroSub}>Small steps today. Big results tomorrow.</Text><TouchableOpacity style={s.heroButton} onPress={() => goTab("Learn")}><Text style={s.heroButtonText}>Explore lessons  →</Text></TouchableOpacity></View>
              <View style={s.levelPanel}><View><Text style={s.miniLabel}>YOUR CLASS</Text><Text style={s.levelText}>{level}</Text></View><View style={s.levelChoices}>{["JSS1","JSS2","JSS3","SS1","SS2","SS3"].map(x=><Pill key={x} active={level===x} onPress={()=>setLevel(x)}>{x}</Pill>)}</View></View>
              <SectionTitle title="Pick up where you left off" action="See all" onPress={() => goTab("Learn")} />
              <TouchableOpacity style={s.continueCard} onPress={() => openSubject(subjects[0])}><View style={[s.subjectIcon,{backgroundColor:subjects[0].color}]}><Text style={s.subjectGlyphSmall}>∑</Text></View><View style={{flex:1}}><Text style={s.cardTitle}>Mathematics</Text><Text style={s.bodyMuted}>Number bases • {level}</Text><View style={s.miniTrack}><View style={[s.miniFill,{width:"38%"}]}/></View></View><Text style={s.chevron}>›</Text></TouchableOpacity>
              <SectionTitle title="Prepare for your exams" action="Explore" onPress={() => goTab("Mock")} />
              <View style={s.examRow}>{["JAMB","WAEC","NECO"].map((x,i)=><TouchableOpacity key={x} onPress={()=>{setExam(x);goTab("Mock");}} style={s.examCard}><Text style={s.examIcon}>{["✦","▤","◈"][i]}</Text><Text style={s.examName}>{x}</Text><Text style={s.examSub}>Practice</Text></TouchableOpacity>)}</View>
            </> : tab === "Learn" ? <>
              <Text style={s.pageTitle}>Your learning space</Text><Text style={s.bodyMuted}>Choose a subject and keep making progress.</Text>
              <View style={s.searchBox}><Text style={s.searchIcon}>⌕</Text><TextInput value={search} onChangeText={setSearch} placeholder="Search subjects..." placeholderTextColor="#A6A3B5" style={s.searchInput}/></View>
              <View style={s.levelPanel}><View><Text style={s.miniLabel}>STUDYING</Text><Text style={s.levelText}>{level}</Text></View><Text style={s.bodyMuted}>Tap a subject to view topics</Text></View>
              {filteredSubjects.map(item=><TouchableOpacity key={item.name} onPress={()=>openSubject(item)} style={s.subjectRow}><View style={[s.subjectIcon,{backgroundColor:item.color}]}><Text style={s.subjectGlyphSmall}>{item.icon}</Text></View><View style={{flex:1}}><Text style={s.cardTitle}>{item.name}</Text><Text style={s.bodyMuted}>{item.topics.length} topics • Notes and practice</Text></View><Text style={s.chevron}>›</Text></TouchableOpacity>)}
            </> : tab === "Mock" ? <>
              <Text style={s.pageTitle}>Exam practice</Text><Text style={s.bodyMuted}>Build confidence with timed practice and review.</Text>
              <View style={s.examHero}><Text style={s.examHeroKicker}>EXAM PREPARATION</Text><Text style={s.examHeroTitle}>Practice with purpose.</Text><Text style={s.examHeroSub}>Choose an exam track to get started.</Text><View style={s.examChips}>{["JAMB","WAEC","NECO"].map(x=><Pill key={x} active={exam===x} onPress={()=>setExam(x)}>{x}</Pill>)}</View></View>
              <View style={s.statRow}><View style={s.statCard}><Text style={s.statValue}>03</Text><Text style={s.statLabel}>Sample questions</Text></View><View style={s.statCard}><Text style={s.statValue}>10 min</Text><Text style={s.statLabel}>Suggested session</Text></View></View>
              <TouchableOpacity style={s.primaryBtn} onPress={startMock}><Text style={s.primaryText}>Start a practice mock  →</Text></TouchableOpacity>
              <View style={s.notice}><Text style={s.noticeTitle}>Demo mode</Text><Text style={s.noticeText}>This starter mock uses three original sample Mathematics questions. Official exam past questions and syllabus-mapped sets are not included yet.</Text></View>
            </> : tab === "Progress" ? <>
              <Text style={s.pageTitle}>Your progress</Text><Text style={s.bodyMuted}>Your learning activity at a glance.</Text>
              <View style={s.progressHero}><Text style={s.progressKicker}>LEARNING JOURNEY</Text><Text style={s.progressBig}>Getting started</Text><Text style={s.progressSub}>Complete lessons and practice mocks to build your progress history.</Text><View style={s.progressTrack}><View style={[s.progressFill,{width:"12%"}]}/></View><Text style={s.progressPercent}>Your dashboard is ready for your first study session.</Text></View>
              <SectionTitle title="Focus areas" /><View style={s.focusCard}><Text style={s.cardTitle}>No weak topics yet</Text><Text style={s.bodyMuted}>After you complete more practice, Scholix can highlight topics that may need extra revision.</Text></View>
            </> : <>
              <Text style={s.pageTitle}>Your profile</Text><Text style={s.bodyMuted}>Manage your Scholix learning profile.</Text>
              <View style={s.profileCard}><View style={s.profileAvatar}><Text style={s.profileAvatarText}>S</Text></View><Text style={s.profileName}>Scholix learner</Text><Text style={s.bodyMuted}>Student • {level}</Text></View>
              <View style={s.profileLine}><Text style={s.cardTitle}>Class level</Text><Text style={s.bodyMuted}>{level}</Text></View>
              <View style={s.profileLine}><Text style={s.cardTitle}>App version</Text><Text style={s.bodyMuted}>1.0.0 preview</Text></View>
              <View style={s.notice}><Text style={s.noticeTitle}>Account and subscription</Text><Text style={s.noticeText}>Sign-in, guardian-approved billing, subscription management and secure account storage will be connected before public launch.</Text></View>
            </>}
          </ScrollView>
          <View style={s.bottomNav}>{nav.map(item=><TouchableOpacity key={item.name} onPress={()=>goTab(item.name)} style={s.navItem}><View style={[s.navIconWrap,tab===item.name&&s.navIconActive]}><Text style={[s.navSymbol,tab===item.name&&{color:VIOLET}]}>{({Home:"⌂",Learn:"▤",Mock:"▣",Progress:"▥",Profile:"◉"})[item.name]}</Text></View><Text style={[s.navLabel,tab===item.name&&s.navLabelActive]}>{item.name}</Text></TouchableOpacity>)}</View>
        </>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:BG}, page:{flex:1,paddingHorizontal:22}, header:{height:58,flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginBottom:22},
  brand:{flexDirection:"row",alignItems:"center",gap:9},brandMark:{width:38,height:38,borderRadius:13,backgroundColor:VIOLET,alignItems:"center",justifyContent:"center"},brandName:{fontSize:24,fontWeight:"800",letterSpacing:-1.2,color:NAVY},
  avatar:{width:38,height:38,borderRadius:19,backgroundColor:"#E9E3FF",alignItems:"center",justifyContent:"center"},avatarText:{color:VIOLET,fontWeight:"800",fontSize:15},
  greeting:{fontSize:28,fontWeight:"800",letterSpacing:-1,color:NAVY},greetingAccent:{fontSize:28,fontWeight:"800",letterSpacing:-1,color:VIOLET,marginBottom:20},
  hero:{backgroundColor:"#30205F",borderRadius:25,padding:21,overflow:"hidden",marginBottom:17},heroTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},heroTag:{flexDirection:"row",alignItems:"center",gap:7,backgroundColor:"rgba(255,255,255,.12)",paddingHorizontal:10,paddingVertical:7,borderRadius:20},dot:{width:6,height:6,borderRadius:3,backgroundColor:"#BBAAFF"},heroTagText:{color:"#E8E1FF",fontSize:9,fontWeight:"800",letterSpacing:1.1},heroTitle:{fontSize:27,fontWeight:"800",color:"#fff",lineHeight:33,marginTop:14,letterSpacing:-.6},heroSub:{fontSize:12,color:"#D5CFF0",marginTop:7},heroButton:{alignSelf:"flex-start",backgroundColor:"#fff",paddingHorizontal:15,paddingVertical:11,borderRadius:12,marginTop:18},heroButtonText:{color:"#38256E",fontWeight:"800",fontSize:12},
  levelPanel:{backgroundColor:"#fff",borderRadius:17,padding:14,marginBottom:23,flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:10},miniLabel:{fontSize:9,color:MUTED,fontWeight:"800",letterSpacing:1.1},levelText:{fontSize:18,fontWeight:"800",color:NAVY,marginTop:3},levelChoices:{flex:1,flexDirection:"row",flexWrap:"wrap",justifyContent:"flex-end",gap:5},pill:{paddingHorizontal:9,paddingVertical:6,borderRadius:9,backgroundColor:"#F2F0F8"},pillActive:{backgroundColor:VIOLET},pillText:{fontSize:9,color:"#77738A",fontWeight:"800"},pillTextActive:{color:"#fff"},
  sectionHead:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginBottom:12},sectionTitle:{fontSize:16,fontWeight:"800",color:NAVY,marginBottom:12,letterSpacing:-.3},action:{fontSize:11,color:VIOLET,fontWeight:"800"},
  continueCard:{flexDirection:"row",alignItems:"center",gap:12,backgroundColor:"#fff",padding:13,borderRadius:17,marginBottom:22},subjectIcon:{width:45,height:45,borderRadius:14,alignItems:"center",justifyContent:"center"},subjectGlyphSmall:{fontSize:21,color:"#4E3A9B",fontWeight:"800"},cardTitle:{fontSize:13,fontWeight:"800",color:NAVY},bodyMuted:{fontSize:11,color:MUTED,lineHeight:17,marginTop:4},miniTrack:{height:4,backgroundColor:"#EEEAF7",borderRadius:4,marginTop:9,width:"90%"},miniFill:{height:4,backgroundColor:VIOLET,borderRadius:4},chevron:{fontSize:25,color:"#B2AEC1",paddingHorizontal:3},
  examRow:{flexDirection:"row",gap:10,marginBottom:20},examCard:{flex:1,backgroundColor:"#fff",borderRadius:15,padding:13},examIcon:{fontSize:18,color:VIOLET,marginBottom:9},examName:{fontSize:13,fontWeight:"800",color:NAVY},examSub:{fontSize:10,color:MUTED,marginTop:3},
  bottomNav:{position:"absolute",bottom:0,left:0,right:0,height:75,backgroundColor:"#fff",borderTopWidth:1,borderTopColor:"#EEEAF4",flexDirection:"row",justifyContent:"space-around",alignItems:"center",paddingBottom:7},navItem:{alignItems:"center",justifyContent:"center",minWidth:53},navIconWrap:{width:34,height:28,borderRadius:10,alignItems:"center",justifyContent:"center"},navIconActive:{backgroundColor:"#F0ECFF"},navSymbol:{fontSize:20,color:"#9B98AA"},navLabel:{fontSize:9,color:"#9B98AA",fontWeight:"700",marginTop:3},navLabelActive:{color:VIOLET},
  pageTitle:{fontSize:27,fontWeight:"800",color:NAVY,letterSpacing:-.8,marginTop:15},searchBox:{height:47,backgroundColor:"#fff",borderRadius:13,flexDirection:"row",alignItems:"center",paddingHorizontal:14,marginTop:20,marginBottom:15},searchIcon:{fontSize:24,color:MUTED},searchInput:{flex:1,fontSize:13,color:NAVY,marginLeft:8},
  subjectRow:{flexDirection:"row",alignItems:"center",gap:12,backgroundColor:"#fff",padding:13,borderRadius:16,marginBottom:9},subjectGlyph:{fontSize:26,color:"#4E3A9B",fontWeight:"800"},subjectHero:{borderRadius:22,padding:23,marginTop:16,marginBottom:22},subjectHeroTitle:{fontSize:24,fontWeight:"800",color:NAVY,marginTop:12},subjectHeroSub:{fontSize:12,color:"#5D5874",marginTop:5},
  topicRow:{flexDirection:"row",alignItems:"center",gap:12,padding:14,backgroundColor:"#fff",borderRadius:14,marginBottom:8},topicNumber:{width:35,height:35,borderRadius:11,backgroundColor:"#F0ECFF",alignItems:"center",justifyContent:"center"},topicNumberText:{fontSize:11,color:VIOLET,fontWeight:"800"},
  topLine:{height:55,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},back:{fontSize:13,color:VIOLET,fontWeight:"800"},eyebrow:{fontSize:9,color:MUTED,fontWeight:"800",letterSpacing:1.2},counter:{fontSize:11,color:NAVY,fontWeight:"800"},
  lessonKicker:{fontSize:10,color:VIOLET,fontWeight:"800",letterSpacing:1.3,marginTop:22},lessonTitle:{fontSize:29,fontWeight:"800",color:NAVY,marginTop:8,letterSpacing:-.8},lessonCard:{backgroundColor:"#fff",padding:18,borderRadius:17,marginTop:17},lessonText:{fontSize:13,color:"#5F5C70",lineHeight:22,marginTop:9},notice:{backgroundColor:"#F0EDFF",padding:15,borderRadius:15,marginTop:17},noticeTitle:{fontSize:12,fontWeight:"800",color:"#4D369B"},noticeText:{fontSize:11,color:"#625A82",lineHeight:18,marginTop:5},
  primaryBtn:{backgroundColor:VIOLET,borderRadius:14,padding:16,alignItems:"center",marginTop:20},primaryText:{color:"#fff",fontSize:13,fontWeight:"800"},
  questionWrap:{paddingTop:30},progressTrack:{height:6,backgroundColor:"#EAE7F3",borderRadius:6,overflow:"hidden"},progressFill:{height:6,backgroundColor:VIOLET,borderRadius:6},questionLabel:{fontSize:10,color:VIOLET,fontWeight:"800",letterSpacing:1.2,marginTop:28},question:{fontSize:24,color:NAVY,fontWeight:"800",lineHeight:32,marginTop:12,marginBottom:24},option:{flexDirection:"row",alignItems:"center",gap:12,padding:14,backgroundColor:"#fff",borderRadius:14,borderWidth:1,borderColor:"#F0EDF5",marginBottom:10},optionSelected:{borderColor:VIOLET,backgroundColor:"#F5F2FF"},optionLetter:{width:30,height:30,borderRadius:10,backgroundColor:"#F1EFF7",alignItems:"center",justifyContent:"center"},optionLetterSelected:{backgroundColor:VIOLET},optionLetterText:{fontSize:11,fontWeight:"800",color:"#77738A"},optionText:{fontSize:13,color:NAVY,fontWeight:"600"},
  resultWrap:{paddingTop:22},resultIcon:{width:62,height:62,borderRadius:22,backgroundColor:"#EEE9FF",alignItems:"center",justifyContent:"center",alignSelf:"center"},resultTitle:{fontSize:24,fontWeight:"800",color:NAVY,textAlign:"center",marginTop:15},resultScore:{fontSize:38,fontWeight:"900",color:VIOLET,textAlign:"center",marginTop:8},explainCard:{backgroundColor:"#fff",padding:14,borderRadius:14,marginTop:12},explain:{fontSize:11,color:"#5F5C70",lineHeight:18,marginTop:7},
  examHero:{backgroundColor:"#30205F",padding:20,borderRadius:22,marginTop:22},examHeroKicker:{fontSize:9,color:"#C8BFFF",fontWeight:"800",letterSpacing:1.2},examHeroTitle:{fontSize:25,color:"#fff",fontWeight:"800",marginTop:13},examHeroSub:{fontSize:12,color:"#D8D0F1",marginTop:6},examChips:{flexDirection:"row",gap:7,marginTop:17},statRow:{flexDirection:"row",gap:10,marginTop:15},statCard:{flex:1,backgroundColor:"#fff",borderRadius:15,padding:16},statValue:{fontSize:19,fontWeight:"800",color:VIOLET},statLabel:{fontSize:10,color:MUTED,marginTop:5},
  progressHero:{backgroundColor:"#30205F",padding:20,borderRadius:22,marginTop:22},progressKicker:{fontSize:9,color:"#C8BFFF",fontWeight:"800",letterSpacing:1.2},progressBig:{fontSize:25,fontWeight:"800",color:"#fff",marginTop:13},progressSub:{fontSize:12,color:"#D8D0F1",lineHeight:19,marginTop:6},progressPercent:{fontSize:10,color:"#D8D0F1",marginTop:10},focusCard:{backgroundColor:"#fff",padding:17,borderRadius:16},
  profileCard:{backgroundColor:"#fff",borderRadius:20,padding:23,alignItems:"center",marginTop:22},profileAvatar:{width:62,height:62,borderRadius:22,backgroundColor:"#EEE9FF",alignItems:"center",justifyContent:"center"},profileAvatarText:{fontSize:26,color:VIOLET,fontWeight:"900"},profileName:{fontSize:16,color:NAVY,fontWeight:"800",marginTop:12},profileLine:{backgroundColor:"#fff",padding:16,borderRadius:13,marginTop:10,flexDirection:"row",justifyContent:"space-between",alignItems:"center"}
});
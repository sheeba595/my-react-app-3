import React from "react";
import {
  Q1_Counter,
  Q3_Limit,
  Q4_Theme,
  Q5_Greeting,
  Q6_InputLength,
  Q7_LimitInput,
  Q8_Remaining,
  Q9_List,
  Q10_EmptyList,
  Q11_AddItem,
  Q12_ClearInput,
  Q13_RemoveLast,
  Q14_RemoveOne,
  Q15_Highlight,
  Q16_ToggleSelect,
  Q17_Count,
  Q18_CountMsg,
  Q19_DisableAdd,
  Q20_Square,
  Q21_Todo,
  Q22_Complete,
  Q23_CompletedCount,
  Q24_Filter,
  Button,      // 25-27 reusable button
  Card,        // 28-30 card
  Q31_Modal,
  Q33_Dropdown,
  Q34_Selected,
  Q35_Loading,
  Q36_Title,
  Q37_LogMount,
  Q38_LogChange,
  Q39_Toggle,
  Q40_Gallery,
  Q41_Preview,
  Q42_Tabs,
  Q43_ActiveTab,
  Q44_Checkboxes,
  Q45_CheckCount,
  Q46_Submit,
  Q47_Store,
  Q48_Get,
  Q49_Clear,
  Q50_Combined
} from "./File.jsx";  

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>React 50 Tasks</h1>

      <Q1_Counter />
      <Q3_Limit />
      <Q4_Theme />
      <Q5_Greeting />
      <Q6_InputLength />
      <Q7_LimitInput />
      <Q8_Remaining />
      <Q9_List />
      <Q10_EmptyList />
      <Q11_AddItem />
      <Q12_ClearInput />
      <Q13_RemoveLast />
      <Q14_RemoveOne />
      <Q15_Highlight />
      <Q16_ToggleSelect />
      <Q17_Count />
      <Q18_CountMsg />
      <Q19_DisableAdd />
      <Q20_Square />
      <Q21_Todo />
      <Q22_Complete />
      <Q23_CompletedCount />
      <Q24_Filter />
      <Button text="Click Me" onClick={() => alert("Clicked")} />
      <Card>Card Content</Card>
      <Q31_Modal />
      <Q33_Dropdown />
      <Q34_Selected />
      <Q35_Loading />
      <Q36_Title />
      <Q37_LogMount />
      <Q38_LogChange />
      <Q39_Toggle />
      <Q40_Gallery />
      <Q41_Preview />
      <Q42_Tabs />
      <Q43_ActiveTab />
      <Q44_Checkboxes />
      <Q45_CheckCount />
      <Q46_Submit />
      <Q47_Store />
      <Q48_Get />
      <Q49_Clear />
      <Q50_Combined />
    </div>
  );
}

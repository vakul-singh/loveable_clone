import streamlit as st
import traceback

from agent.graph import agent
from agent.tools import init_project_root, set_project_root

st.set_page_config(page_title="Make any app you want : Loveable Clone", layout="centered")

st.title("🛠️ Make any app you want : Loveable Clone")

with st.form("project_form"):
    user_prompt = st.text_area("Enter your project prompt", height=150)
    folder_name = st.text_input("Enter project folder name", value="generated_project")
    recursion_limit = st.number_input("Recursion limit", min_value=1, max_value=200, value=20, step=1)
    submitted = st.form_submit_button("Generate Project")

if submitted:
    if not user_prompt.strip():
        st.error("Please enter a project prompt.")
    else:
        folder = folder_name.strip() or "generated_project"
        try:
            with st.spinner("Running agent... this may take a while(4-7 mins)"):
                set_project_root(folder)
                result = agent.invoke(
                    {"user_prompt": user_prompt},
                    {"recursion_limit": int(recursion_limit)}
                )
            st.success("Done!")
            st.subheader("Final State")
            st.json(result)
        except Exception as e:
            st.error(f"Error: {e}")
            st.code(traceback.format_exc())
from pydantic import BaseModel, Field, ConfigDict
from typing import Optional

class File(BaseModel):
    path:str = Field(
        description="The path of the file to be created or modified"
    )
    purpose:str = Field(
        description="The purpose of the file, e.g. 'main application logic', 'user interface', 'API endpoint', etc"
    )

class Plan(BaseModel):
    name:str = Field(
        description="The name of the app to be built")
    description:str= Field(
        description="A one line app description to be built. E.g. a web application for managing personal finances")
    techstack:str = Field(
        description="the techstack to be used for the app, keep the app simple. Eg: React, javascript, CSS, python, flask, etc")
    features:list[str] = Field(
        description="the minimim list of features a app should usually have, e.g. , data visualization, dashboard, etc")
    files:list[File] = Field(
        description="A list of file to be created each with 'path' and 'purpose'")


class ImplementationTasks(BaseModel):
    filepath:str=Field(
        description="The path of the file to be modified")
    task_description:str= Field(
        description="A detailed description of the task to be performed on the file, e.g. 'add user authentication', 'implement data processing logic', etc.")

class TaskPlan(BaseModel):
    implementation_steps:list[ImplementationTasks]= Field(
        description="A list of tasks to be performed on the files, implementation_step should specify the tasks in order from the first step to the last step and also in each step it should specify what the developer should do, e.g. 'write the code for the main application logic', 'write the code for the user authentication', etc.")
    model_config = ConfigDict(extra="allow")

class CoderState(BaseModel):
    task_plan: TaskPlan = Field(description="The task plan to be executed")
    current_step_idx: int = Field(0,description="The current step to be executed")
    current_file_content: Optional[str] = Field(None, description="The content of the file currently being edited or created")

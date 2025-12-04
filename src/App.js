import {Component} from 'react'
import {v4 as uuid} from 'uuid'
import './App.css'

// These are the lists used in the application. You can move them to any component needed.

const tagsList = [
  {
    optionId: 'HEALTH',
    displayText: 'Health',
  },
  {
    optionId: 'EDUCATION',
    displayText: 'Education',
  },
  {
    optionId: 'ENTERTAINMENT',
    displayText: 'Entertainment',
  },
  {
    optionId: 'SPORTS',
    displayText: 'Sports',
  },
  {
    optionId: 'TRAVEL',
    displayText: 'Travel',
  },
  {
    optionId: 'OTHERS',
    displayText: 'Others',
  },
]

class App extends Component {
  state = {
    inputText: '',
    activeId: tagsList[0].optionId,
    list: [],
    selectedTag: '',
  }

  onChangeInputText = event => {
    this.setState({inputText: event.target.value})
  }

  onClickOption = event => {
    this.setState({activeId: event.target.value})
  }

  onClickAdd = event => {
    event.preventDefault()
    const {inputText, activeId} = this.state
    const updatedList = {inputText, activeId, id: uuid()}
    this.setState(prevState => ({
      list: [...prevState.list, updatedList],
      inputText: '',
      activeId: tagsList[0].optionId,
    }))
  }

  onClickTag = id => {
    this.setState(prevState => ({
      selectedTag: prevState.selectedTag === id ? '' : id,
    }))
  }

  getFilteredList = () => {
    const {list, selectedTag} = this.state
    if (selectedTag === '') {
      return list
    }
    return list.filter(each => each.activeId === selectedTag)
  }

  render() {
    const {inputText, activeId, selectedTag} = this.state
    const filteredList = this.getFilteredList()
    console.log(filteredList)

    console.log(activeId)
    return (
      <div className="container">
        <form className="left-container" onSubmit={this.onClickAdd}>
          <h1 className="heading">Create a task!</h1>
          <label className="label" htmlFor="task">
            Task
            <input
              id="task"
              type="text"
              className="input"
              placeholder="Enter the task here"
              onChange={this.onChangeInputText}
              value={inputText}
            />
          </label>

          <label className="label" htmlFor="tags">
            Tags
          </label>
          <select
            className="input"
            value={activeId}
            onChange={this.onClickOption}
            id="tags"
          >
            {tagsList.map(each => (
              <option value={each.optionId}>{each.displayText}</option>
            ))}
          </select>
          <button type="submit" className="button">
            Add Task
          </button>
        </form>
        <div className="right-container">
          <h1 className="tags-tasks">Tags</h1>
          <ul className="btn-container">
            {tagsList.map(each => (
              <li key={each.optionId}>
                <button
                  type="button"
                  className={
                    selectedTag === each.optionId ? 'active-tag' : 'tag-btn'
                  }
                  onClick={() => {
                    this.onClickTag(each.optionId)
                  }}
                >
                  {each.displayText}
                </button>
              </li>
            ))}
          </ul>
          <h1 className="tags-tasks">Tasks</h1>
          <div className="list-container">
            {filteredList.length === 0 && (
              <p className="tags-tasks">No Tasks Added Yet</p>
            )}

            <ul>
              {filteredList.map(each => (
                <li key={each.id} className="list-item">
                  <p className="text">{each.inputText}</p>
                  <div className="the-tag">
                    <p>{each.activeId}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default App

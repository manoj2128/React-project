import { Component } from "react";

interface Mystate {
    name: any,
    age: any

}
interface Mypropse {

}


class LifeCycle extends Component<Mypropse , Mystate > {


    constructor(prop: any) {
        super(prop);
        this.state = {
            name: 'Free Time',
            age: 5
        }
    }
    changeState = () => {
        this.setState({
            name: 'Manoj',
            age: this.state.age + 1
        })
    }

    render() {
        return (
            <>
                <h1>LifeCycle</h1>
                <p> {this.state.name}</p>

                <p>{this.state.age}</p>
                <button className="btn btn-success" onClick={() => this.changeState()}>Change my State</button>
            </>
        )

    }

}
export default LifeCycle
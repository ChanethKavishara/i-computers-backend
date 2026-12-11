import Student from "../models/student.js";

export function createStudent(req,res){
    const newStudent = new Student({
            name: req.body.name,
            age: req.body.age,
            city: req.body.city
        });
    newStudent.save().then(()=>{
        res.json(
            {
                message: "student added successfully"
            }
        );
    });
}

export async function createStudentAsy(req,res) {

    if(req.user == null){
        res.status(403).json(
            {
                message : "unauthorize access.you need to login before creating student"
            }
        )
        return
    }
    if(req.user.isAdmin == false){
        res.status(403).json(
            {
                message : "unauthorize access.you need to be admin to create student"
            }
        )
        return
    }

    try{

        const newStudent = new Student({
            name: req.body.name,
            age: req.body.age,
            city: req.body.city
        });
    await newStudent.save();
    res.json({
        message : "student added successfully"
    });

    }catch(e){
        res.status(500).json({
            message : "error creating student"
        });
    }
    
}

export function getStudents(req,res){
    Student.find().then(
        (students)=>{
            console.log("student founnd");
            res.json(students);
        }
    );
}

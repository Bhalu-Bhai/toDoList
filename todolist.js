var app = new Vue({
    el: "#app1",
    data: {
        Tasks: [
            // { text: "Learn Vue", id: Date.now() + Math.random(), completed: false },
            // { text: "Practice JS", id: Date.now() + Math.random(), completed: false },
            // { text: "Cutie", id: Date.now() + Math.random(), completed: false },
            // // { text: "Dear", id: Date.now() + Math.random(), completed: false },
            // // { text: "Blossome", id: Date.now() + Math.random(), completed: false },
            // { text: "Kubra", id: Date.now() + Math.random(), completed: false },
            // { text: "Princess", id: Date.now() + Math.random(), completed: false },
            // // {text: "Miss", id : Date.now() + Math.random() ,completed: false},
            // { text: "Rakshash", id: Date.now() + Math.random(), completed: true }
        ],
        newTask: "",
        search: "",
        filterMode: "all"
    },

    created: function () {
        var saved = localStorage.getItem("tasks");
        if (saved) {
            this.Tasks = JSON.parse(saved);
        }
    },
    methods: {
        addTask: function () {
            if (this.newTask !== '') {
                this.Tasks.push({
                    text: this.newTask,
                    id: Date.now(),
                    completed: false
                })
                this.newTask = ""
            }
        },
        deleteTask(taskToDelete) {
            this.Tasks = this.Tasks.filter(task => task !== taskToDelete)
        },

        toggleTask(task) {
            task.completed = !task.completed
        }

    },
    computed: {
        filteredTasks() {
            return this.Tasks.filter(task => {
                const matchesSearch = task.text.toLowerCase().includes(this.search.toLowerCase())

                if (this.filterMode === "pending") {
                    return !task.completed && matchesSearch
                }

                if (this.filterMode === "completed") {
                    return task.completed && matchesSearch
                }

                return matchesSearch
            })
        },
        pendingCount: function () {
            return this.Tasks.filter(function (task) {
                return !task.completed;
            }).length;
        },

        completedCount: function () {
            return this.Tasks.filter(function (task) {
                return task.completed;
            }).length;
        },

        completionRate: function () {
            if (this.Tasks.length === 0) {
                return 0;
            }

            return Math.round(
                (this.completedCount / this.Tasks.length) * 100
            );
        }
    },
    watch: {
        Tasks: {
            handler: function (newTasks) {
                localStorage.setItem("tasks", JSON.stringify(newTasks))
            },
            deep: true
        }
    }
})


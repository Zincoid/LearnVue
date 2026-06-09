<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const currentPage = ref(4)
const pageSize = ref(100)
const size = ref('default')
const background = ref(false)
const disabled = ref(false)

const handleSizeChange = (val) => {
    console.log(`${val} items per page`)
}
const handleCurrentChange = (val) => {
    console.log(`current page: ${val}`)
}

const tableData = [
    {
        date: '2016-05-03',
        name: 'Tom',
        address: 'No. 189, Grove St, Los Angeles',
    },
    {
        date: '2016-05-02',
        name: 'Tom',
        address: 'No. 189, Grove St, Los Angeles',
    },
    {
        date: '2016-05-04',
        name: 'Tom',
        address: 'No. 189, Grove St, Los Angeles',
    },
    {
        date: '2016-05-01',
        name: 'Tom',
        address: 'No. 189, Grove St, Los Angeles',
    },
]

const handleEdit = (index, row) => {
    console.log(index, row)
}
const handleDelete = (index, row) => {
    console.log(index, row)
}

const dialogVisible = ref(false)

const handleClose = (done) => {
    ElMessageBox.confirm('Are you sure to close this dialog?')
        .then(() => {
            done()
        })
        .catch(() => {
            // catch error
        })
}

const formInline = ref({
    user: '',
    region: '',
    date: '',
})

const formRef = ref()

const submitForm = () => {
    if (!formRef.value) return  // 确保 formRef 已经被绑定到 el-form 上
    formRef.value.validate(async (valid) => {  // 通过 formRef 调用 validate 方法进行表单验证
        if (valid) {
            ElMessage.success('form is valid!')
            // 提交表单数据...
            resetForm()  // 重置表单
        } else {
            ElMessage.error('form is invalid!')
        }
    })
}

const resetForm = () => {
    if (!formRef.value) return  // 确保 formRef 已经被绑定到 el-form 上
    formRef.value.resetFields()  // 通过 formRef 调用 resetFields 方法重置表单
}

const rules = ref({
    user: [
        { required: true, min: 3, max: 20, message: '用户名长度必须在3到20个字符之间', trigger: 'blur' },  // blur 事件触发验证
    ],
    region: [
        { required: true, message: '请选择区域', trigger: 'blur' },
    ],
    date: [
        { required: true, message: '请选择日期', trigger: 'blur' },
    ],
})
</script>

<template>
    <div class="example">
        <div class="button-row">
            <el-button>Default</el-button>
            <el-button type="primary">Primary</el-button>
            <el-button type="success">Success</el-button>
            <el-button type="info">Info</el-button>
            <el-button type="warning">Warning</el-button>
            <el-button type="danger">Danger</el-button>
        </div>

        <div class="button-row">
            <el-button plain>Plain</el-button>
            <el-button type="primary" plain>Primary</el-button>
            <el-button type="success" plain>Success</el-button>
            <el-button type="info" plain>Info</el-button>
            <el-button type="warning" plain>Warning</el-button>
            <el-button type="danger" plain>Danger</el-button>
        </div>
    </div>

    <div class="example">
        <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="date" label="Date" width="180" />
            <el-table-column prop="name" label="Name" width="180" />
            <el-table-column prop="address" label="Address" />
            <el-table-column label="Operations">
                <template #default="scope">
                    <el-button size="small" @click="handleEdit(scope.$index, scope.row)">
                        Edit
                    </el-button>
                    <el-button size="small" type="danger" @click="handleDelete(scope.$index, scope.row)">
                        Delete
                    </el-button>
                </template>
            </el-table-column>
        </el-table>
    </div>

    <div class="example">
        <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize"
            :page-sizes="[100, 200, 300, 400]" :size="size" :disabled="disabled" :background="background"
            layout="total, sizes, prev, pager, next, jumper" :total="400" @size-change="handleSizeChange"
            @current-change="handleCurrentChange" />
    </div>

    <div class="example">
        <el-button plain @click="dialogVisible = true">
            Click to open the Dialog
        </el-button>
    </div>

    <el-dialog v-model="dialogVisible" title="Tips" width="500" :before-close="handleClose">
        <span>This is a message</span>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="dialogVisible = false">Cancel</el-button>
                <el-button type="primary" @click="dialogVisible = false">
                    Confirm
                </el-button>
            </div>
        </template>
    </el-dialog>

    <div class="example">
        <el-form :inline="true" :model="formInline" class="demo-form-inline" :rules="rules" ref="formRef">
            <el-form-item label="Approved by" prop="user">  <!-- 通过 prop 绑定到 rules 中的字段 -->
                <el-input v-model="formInline.user" placeholder="Approved by" clearable />
            </el-form-item>
            <el-form-item label="Activity zone" prop="region">
                <el-select v-model="formInline.region" placeholder="Activity zone" clearable>
                    <el-option label="Zone one" value="shanghai" />
                    <el-option label="Zone two" value="beijing" />
                </el-select>
            </el-form-item>
            <el-form-item label="Activity time" prop="date">
                <el-date-picker v-model="formInline.date" type="date" placeholder="Pick a date" clearable />
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="submitForm">Query</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<style scoped>
.example {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    padding: 20px;
}

.demo-form-inline .el-input {
    --el-input-width: 220px;
}

.demo-form-inline .el-select {
    --el-select-width: 220px;
}
</style>

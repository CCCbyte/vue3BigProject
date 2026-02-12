import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'

export default defineConfig([
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,js,mjs,jsx}'],
    rules: {
      //格式化美观工具
      'prettier/prettier':[
        'warn',
        {
          singleQuote: true, //单引号
          semi:false, //无分号
          printWidth: 80, //每行最大长度
          trailingComma: 'none', //不加尾随逗号
          endOfLine: 'auto', //换行符合不限制
        }
      ],
      //ESlint规则 专注在规范
      'vue/muti-word-component-names':[
        'warn',
        {
          ignores:['index'] //忽视index的多字符命名
        }
      ],
      'vue/no-setup-props-destructure':['off'],//关闭props解构校验

      //添加未定义变量错误提示
      'no-undef':'error'
    }
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ElMessage: 'readonly',
        ElMessageBox: 'readonly',
        ElLoading: 'readonly',
      },
    },
  },
  
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],

  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  skipFormatting,
]
)

import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '0e88cc71cc0d464aaf3a9dd800e079a9'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'fd0c9b0ec91246aaaf38c143a2070e15'
                    }
                }
            }
        }
    }
}

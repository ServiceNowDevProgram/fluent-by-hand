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
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '57420d2c068d4d7181692fb7dcceb726'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '73197672a7f24493a8913cee6e400ef5'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'manufacturer'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '755de7005bdc4fa1b4fe9a5440c5e70b'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7e3e842a4b2c4f6eae79be3d9afdbd46'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a636392ec39140d39ab85211542af34b'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b67d5667871b49768733072a412b0807'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'manufacturer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'baf66f003c514d1c93b2f2eee1aaa69c'
                        key: {
                            name: 'x_679488_rideops_ride'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'f53fb065d4fb4b4f88ead49634eb2d73'
                        key: {
                            name: 'x_679488_rideops_ride'
                        }
                    },
                ]
            }
        }
    }
}

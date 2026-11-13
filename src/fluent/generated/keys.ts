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
                        table: 'sys_choice'
                        id: '0ef60a665a8241d4a7746630227e23b1'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
                            value: 'closed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b4c158c69d243ba87de837ad5226e7e'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '32f65a8cfb0f4b90871dae12f9cb3f34'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '37ab0aa1157942abb0fed1d91a4aa64e'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4051237a306b4b1fb7a1dc784ce1d426'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                            value: 'extreme'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '48c87a28482448b19fc8232765a1facf'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '51c2bffd52b84fe28a31f9e9c3bf6050'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'min_height'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '57420d2c068d4d7181692fb7dcceb726'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5ed956f055844a3baf5ea198cd71fea7'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'opened_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b74701da928409a936fe08a1bbf7b6f'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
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
                        table: 'sys_choice'
                        id: '75e6ea65bf384963a14062a4e7523d15'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                            value: 'family'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7d8dcf3cef13484e98f132a8d31b35f6'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                            value: 'kiddieland'
                            language: 'en'
                            dependent_value: 'NULL'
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
                        table: 'sys_choice'
                        id: '85ab7e5e86014887b6b2157829dc5ad9'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                            value: 'moderate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '862921188ce045699508596acb0fcdcf'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'maintenance_group'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '92c685140d8a4fd1943e168ad4588723'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
                            value: 'open'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '94b9f2d3d07d4f279fdbae8de92c2928'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'ride_lead'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '959fb4c0980a4cbf87233628bea6da4a'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                            value: 'lagoon'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9c2e60ae204c40aca709f536c98a557f'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'capacity'
                            language: 'en'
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
                        id: 'aabf7b9571b5471d8a8b9fdd98424117'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'min_height'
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
                        table: 'sys_documentation'
                        id: 'bc2f1ee14dfc4002ae878149b02c8c5c'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c11c5b03299243afa5b5805ee9c175db'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'opened_on'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db6fedd6f59a4763891ddd9078bea670'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'maintenance_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ddd6222e31b443b2aaebe0ce91008bbb'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
                            value: 'frontier'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de01813da17b46e7a11130c8eec6245b'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e260d65912e242738b5056ff3ea9e75f'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'capacity'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e4084e0f74ea4b10875264fec6dc3cb8'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'ride_lead'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e5fb343f9a74400db07cbf3188fe5939'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'thrill_level'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f2628e7f157848b285e133470c81a6be'
                        key: {
                            name: 'x_679488_rideops_ride'
                            element: 'park_zone'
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

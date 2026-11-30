import { uid, moveItem } from './api';
import { Field, IconSelect, RowButtons, Section } from './Controls';

// Универсальный редактор списка: renderFields рисует поля одной записи
function ListEditor({ list, onChange, blank, renderFields, emptyText, addLabel }) {
    const patch = (id, values) => onChange(list.map((x) => (x.id === id ? { ...x, ...values } : x)));

    return (
        <>
            {list.length === 0 && <p className="adm-empty">{emptyText}</p>}
            {list.map((item, i) => (
                <div key={item.id} className="adm-card">
                    <div className="adm-card-fields">{renderFields(item, (values) => patch(item.id, values))}</div>
                    <RowButtons index={i} length={list.length}
                        onMove={(delta) => onChange(moveItem(list, i, delta))}
                        onRemove={() => onChange(list.filter((x) => x.id !== item.id))} />
                </div>
            ))}
            <button type="button" className="adm-btn adm-btn-ghost"
                onClick={() => onChange([...list, { ...blank, id: uid() }])}>{addLabel}</button>
        </>
    );
}

export function NewsEditor({ draft, change }) {
    return (
        <Section title="Новости" hint="Показываются на странице «Новости» сверху вниз в том порядке, как здесь.">
            <ListEditor
                list={draft.news}
                onChange={(next) => change((d) => { d.news = next; })}
                blank={{ title: '', text: '' }}
                addLabel="+ Новость"
                emptyText="Новостей пока нет."
                renderFields={(item, set) => (
                    <>
                        <Field label="Заголовок">
                            <input className="adm-input" value={item.title} onChange={(e) => set({ title: e.target.value })} />
                        </Field>
                        <Field label="Текст">
                            <textarea className="adm-input" rows={5} value={item.text} onChange={(e) => set({ text: e.target.value })} />
                        </Field>
                    </>
                )}
            />
        </Section>
    );
}

export function TextsEditor({ draft, change }) {
    return (
        <>
            <Section title="Блок «Как мы работаем»" hint="Значки с пояснениями на главной странице.">
                <ListEditor
                    list={draft.principles}
                    onChange={(next) => change((d) => { d.principles = next; })}
                    blank={{ title: '', text: '', icon: 'check' }}
                    addLabel="+ Пункт"
                    emptyText="Блок не будет показан, пока в нём нет пунктов."
                    renderFields={(item, set) => (
                        <>
                            <Field label="Значок"><IconSelect value={item.icon} onChange={(icon) => set({ icon })} /></Field>
                            <Field label="Заголовок">
                                <input className="adm-input" value={item.title} onChange={(e) => set({ title: e.target.value })} />
                            </Field>
                            <Field label="Текст">
                                <textarea className="adm-input" rows={3} value={item.text} onChange={(e) => set({ text: e.target.value })} />
                            </Field>
                        </>
                    )}
                />
            </Section>

            <Section title="Тексты на главной странице" hint="Идут под блоком «Как мы работаем».">
                <ListEditor
                    list={draft.mainTexts}
                    onChange={(next) => change((d) => { d.mainTexts = next; })}
                    blank={{ title: '', text: '', align: 'start' }}
                    addLabel="+ Текст"
                    emptyText="Текстов нет."
                    renderFields={(item, set) => (
                        <>
                            <Field label="Заголовок (можно оставить пустым)">
                                <input className="adm-input" value={item.title} onChange={(e) => set({ title: e.target.value })} />
                            </Field>
                            <Field label="Текст">
                                <textarea className="adm-input" rows={3} value={item.text} onChange={(e) => set({ text: e.target.value })} />
                            </Field>
                            <Field label="Выравнивание заголовка">
                                <select value={item.align} onChange={(e) => set({ align: e.target.value })}>
                                    <option value="start">Слева</option>
                                    <option value="end">Справа</option>
                                </select>
                            </Field>
                        </>
                    )}
                />
            </Section>

            <Section title="«У нас вы можете приобрести»" hint="Список в начале страницы «Продукция».">
                <ListEditor
                    list={draft.species}
                    onChange={(next) => change((d) => { d.species = next; })}
                    blank={{ title: '', icon: 'check' }}
                    addLabel="+ Пункт"
                    emptyText="Блок не будет показан, пока в нём нет пунктов."
                    renderFields={(item, set) => (
                        <>
                            <Field label="Значок"><IconSelect value={item.icon} onChange={(icon) => set({ icon })} /></Field>
                            <Field label="Текст">
                                <input className="adm-input" value={item.title} onChange={(e) => set({ title: e.target.value })} />
                            </Field>
                        </>
                    )}
                />
            </Section>
        </>
    );
}

function StringList({ label, values, onChange, placeholder }) {
    return (
        <Field label={label}>
            <div className="adm-strings">
                {values.map((value, i) => (
                    <div key={i} className="adm-string-row">
                        <input className="adm-input" value={value} placeholder={placeholder}
                            onChange={(e) => onChange(values.map((v, j) => (j === i ? e.target.value : v)))} />
                        <button type="button" className="adm-icon-btn adm-danger" aria-label="Удалить"
                            onClick={() => onChange(values.filter((_, j) => j !== i))}>✕</button>
                    </div>
                ))}
                <button type="button" className="adm-btn adm-btn-ghost" onClick={() => onChange([...values, ''])}>+ Добавить</button>
            </div>
        </Field>
    );
}

export function ContactsEditor({ draft, change }) {
    const { contacts } = draft;
    const set = (key) => (value) => change((d) => { d.contacts[key] = value; });

    return (
        <Section title="Контакты" hint="Используются на странице «Контакты», в футере и в шапке (первый телефон).">
            <StringList label="Телефоны" values={contacts.phones} onChange={set('phones')} placeholder="+7 (978) 000-00-00" />
            <StringList label="Электронная почта" values={contacts.emails} onChange={set('emails')} placeholder="mail@example.ru" />
            <Field label="Адрес">
                <input className="adm-input" value={contacts.address} onChange={(e) => set('address')(e.target.value)} />
            </Field>
            <Field label="Режим работы">
                <input className="adm-input" value={contacts.hours} onChange={(e) => set('hours')(e.target.value)} />
            </Field>
        </Section>
    );
}

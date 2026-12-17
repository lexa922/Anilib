import { designTokens } from './theme.js';

export default {
    title: 'Design System/Foundations/Design Tokens',
    parameters: {
        layout: 'fullscreen'
    }
};

export const ColorsAndSurfaces = {
    name: 'Кольори та поверхні',
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            <section>
                <h3 style={{ margin: '0 0 var(--space-3)', color: 'var(--color-text)' }}>
                    Семантичні кольори
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 'var(--space-3)' }}>
                    {designTokens.semanticColors.map((token) => (
                        <div
                            key={token.cssVar}
                            style={{
                                backgroundColor: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                padding: 'var(--space-3)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--space-2)'
                            }}
                        >
                            <div
                                style={{
                                    height: '3rem',
                                    borderRadius: 'var(--radius-sm)',
                                    backgroundColor: `var(${token.cssVar})`,
                                    border: '1px solid var(--color-border)'
                                }}
                            />
                            <strong style={{ fontSize: 'var(--text-sm)' }}>{token.name}</strong>
                            <code style={{ fontSize: 'var(--text-xs)', color: 'var(--color-primary)' }}>
                                {token.cssVar}
                            </code>
                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                                {token.description}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h3 style={{ margin: '0 0 var(--space-3)', color: 'var(--color-text)' }}>
                    Поверхні, рамки та текст
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 'var(--space-3)' }}>
                    {designTokens.surfaceColors.map((token) => (
                        <div
                            key={token.cssVar}
                            style={{
                                backgroundColor: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                padding: 'var(--space-3)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--space-2)'
                            }}
                        >
                            <div
                                style={{
                                    height: '3rem',
                                    borderRadius: 'var(--radius-sm)',
                                    backgroundColor: `var(${token.cssVar})`,
                                    border: '1px solid var(--color-border-strong)'
                                }}
                            />
                            <strong style={{ fontSize: 'var(--text-sm)' }}>{token.name}</strong>
                            <code style={{ fontSize: 'var(--text-xs)', color: 'var(--color-primary)' }}>
                                {token.cssVar}
                            </code>
                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                                {token.description}
                            </span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
};

export const TypographySpacingRadii = {
    name: 'Типографіка, відступи, радіуси та тіні',
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            <section>
                <h3 style={{ margin: '0 0 var(--space-3)' }}>Типографіка</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    {designTokens.typography.map((t) => (
                        <div
                            key={t.cssVar}
                            style={{
                                display: 'flex',
                                alignItems: 'baseline',
                                gap: 'var(--space-4)',
                                padding: 'var(--space-2) var(--space-3)',
                                backgroundColor: 'var(--color-surface)',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--color-border)'
                            }}
                        >
                            <code style={{ width: '7rem', fontSize: 'var(--text-xs)', color: 'var(--color-primary)' }}>
                                {t.cssVar}
                            </code>
                            <span style={{ fontSize: `var(${t.cssVar})`, fontWeight: 'var(--font-semibold)' }}>
                                {t.sample}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h3 style={{ margin: '0 0 var(--space-3)' }}>Шкала відступів</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    {designTokens.spacing.map((s) => (
                        <div key={s.cssVar} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                            <code style={{ width: '7rem', fontSize: 'var(--text-xs)', color: 'var(--color-primary)' }}>
                                {s.cssVar}
                            </code>
                            <div
                                style={{
                                    width: `var(${s.cssVar})`,
                                    height: 'var(--space-4)',
                                    backgroundColor: 'var(--color-primary)',
                                    borderRadius: 'var(--radius-xs)'
                                }}
                            />
                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                                {s.value}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h3 style={{ margin: '0 0 var(--space-3)' }}>Радіуси та тіні</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
                    {designTokens.radii.map((r) => (
                        <div
                            key={r.cssVar}
                            style={{
                                width: '8rem',
                                height: '5rem',
                                backgroundColor: 'var(--color-surface-card)',
                                border: '1px solid var(--color-primary)',
                                borderRadius: `var(${r.cssVar})`,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 'var(--space-1)',
                                fontSize: 'var(--text-xs)'
                            }}
                        >
                            <strong>{r.name}</strong>
                            <span style={{ color: 'var(--color-text-muted)' }}>{r.value}</span>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-5)', marginTop: 'var(--space-5)' }}>
                    {designTokens.shadows.map((sh) => (
                        <div
                            key={sh.cssVar}
                            style={{
                                width: '9rem',
                                height: '4.5rem',
                                backgroundColor: 'var(--color-surface-card)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                boxShadow: `var(${sh.cssVar})`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 'var(--text-xs)'
                            }}
                        >
                            <code>{sh.cssVar}</code>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
};
